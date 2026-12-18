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


//* Temporary testing
console.log("Raw token length", verificationToken.length)
console.log("Hashed token",hashedToken.length)
console.log("Raw and hashed token differs", verificationToken!= hashedToken);

console.log("Expiry is 15 minutes:",user.email_verification_expiry.getTime() - Date.now());
  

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

await user.save();

sendResponse (res,{
    message: "Email verified Successfully",
    statusCode: 200,
    data:null


})

});


