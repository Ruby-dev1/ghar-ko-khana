import { NextFunction,Request,Response } from "express";
import User from "../models/user.model";
import { catchAsync } from "../utils/catchAsync.utils";
import AppError from "../utils/AppError.utils";
import { hashPassword,comparePassword } from "../utils/bcrypt.utils";
import { generateJwtToken } from "../utils/jwt.utils";
import { IJwtpayload } from "../types/global";
import ENV_CONFIG from "../config/env.config";
import { sendResponse } from "../utils/sendrespoonse.utils";
import { sendEmail } from "../utils/emailservice.utils";
import { newLoginDetectedHtml,emailVerificationHtml } from "../utils/emailTemplates.utils";
import { uploadToCloudinary } from "../utils/cloudinary.utils";
import crypto from "crypto";
const uploadFolder = "profile_images";

//* register

export const register = catchAsync(async(req:Request,res:Response, next:NextFunction)=>{

    //*body

    const {full_name,email,password, phone} = req.body;
    const file = req.file;
    console.log(file);

  

    const user = new User({email, password, full_name,phone})


    //* hash password - 

    const hashPass = await hashPassword(password);
    user.password = hashPass;

    //* hadnle profile_image upload 

    if(file){
        //*upload to cloudinary

     const uploadedImage = await uploadToCloudinary(file,uploadFolder);
     user.profile_image = uploadedImage;
    }

 //* Generate email verification token

    const verificationToken = crypto.randomBytes(32).toString("hex")

    const verificationUrl = `http://localhost:8080/api/v1/auth/verify-email?token=${verificationToken
    }`

 //* Hash verification token
const hashedToken = crypto
.createHash("sha256")
.update(verificationToken)
.digest("hex");


//* Store hashed token and expiry

user.email_verification_token = hashedToken;
user.email_verification_expiry= new Date(
    Date.now()+15*60*1000
)

//! save user
await user.save();


sendEmail({
    to: user.email,
    subject: "Verify Your Email Address",
    html: emailVerificationHtml({
        full_name: user.full_name,
        verificationUrl,
    }),
});


///* converting mongoose doc to js object 

const {password:user_pass,...rest} = user.toObject()


//* success response

sendResponse (res,{
    message:"Account created",
    statusCode: 201,
    data:rest,

})

})

//* verify email

export const verifyEmail= catchAsync(async(req:Request, res:Response, next:NextFunction)=>{

    const{token} = req.query;


    if(!token || typeof token !== "string"){
        return next (new AppError("verificaiton token is required",400));
    }

    //* Token hashed

const hashedToken = crypto.
createHash("sha256")
.update(token)
.digest("hex")

const user = await User.findOne({
    email_verification_token:hashedToken,
    email_verification_expiry:{$gt:new Date()},

}).select("+email_verification_token +email_verification_expiry")

if(!user){
    return  next(new AppError("Invalid or expired verification token ",400));
}

user.is_email_verified = true;

user.email_verification_token = undefined;
user.email_verification_expiry = undefined;

await user.save();

sendResponse (res,{
    message: "Email verified Successfully",
    statusCode: 200,
    data:null


})

});


//* login

export const login = catchAsync(async(req:Request, res:Response, next:NextFunction)=>{

    const { email, password} = req.body;


    //* find user by email

    const user = await User.findOne({email:email}).select("+password");


    if(!user){
        throw new AppError("credentials not matched",400);
    }

    //* compare password 

    const isPassMatched = await comparePassword(password, user.password);

    if(!isPassMatched){
        throw new AppError("credentials not matched",400);
    }

    if(!user.is_email_verified){
        throw new AppError("please verify your email before logging in ",400)
    }

    sendEmail({
        to:user.email,
        subject:"login Detected",
        html:newLoginDetectedHtml({
            full_name:user.full_name,
            email:user.email,
            loginTime: new Date (Date.now()),
  device: req.headers["user-agent"] || "Unknown device",

        }),


    })

    //todo: generate jwt token 

    const payload: IJwtpayload={
        _id:user._id,
        email:user.email,
        role:user.role,
    }

    const access_token = generateJwtToken(payload)

    res.cookie("access_token",access_token,{
        httpOnly: ENV_CONFIG.NODE_ENV==="development"?false:true,
        secure:ENV_CONFIG.NODE_ENV==="development"?false:true,
        maxAge:7*24*60*60*10000,
        sameSite:ENV_CONFIG.NODE_ENV==="development"?"lax":"none",

    })

    const {password:p,...rest}= user.toObject();


    //* send success response

    sendResponse (res,{
        message: "Login success",
        statusCode:201,
        data:{
            user:rest,
            access_token,
        }
    })

})


