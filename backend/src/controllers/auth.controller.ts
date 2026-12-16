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
import { newLoginDetectedHtml,accountCreatedHtml } from "../utils/emailTemplates.utils";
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

})