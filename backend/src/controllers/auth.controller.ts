// import { Request, Response ,NextFunction } from "express";
// import { catchAsync } from "../utils/catchAsync.utils";
// import AppError from "../utils/AppError.utils";
// import User from "../models/user.model";
// import {hashPassword, comparePassword} from "../bcrypt.utils"
// //* register 



// export const register = catchAsync(async(req:Request,res:Response, next:NextFunction)=>{



//     //* body

//     const { full_name, email, password, phone}= req.body;
//     // const file = req.file
//     // console.log(file);


//     if(!full_name){
//          throw new AppError("full_name is required",400)};

//          if(!email)
//          { throw new AppError("email is required",400)};

//          if(!password)
//          { throw new AppError("password is required",400)};

//     const user = new User ({ email, password, full_name, phone})



//     //* hash password - find in site bcryptjs npm 

//     const hashPass = await hashPassword(password);
//     user.password = hashPass;
// })



// //* handle profile_image upload



// //* login

// export const login = catchAsync(async(req:Request, res:Response, next:NextFunction)=>{

//     const { email, password}= req.body;

//     if(!email){
//         throw new AppError("email is required",400);
//     }

//     if(!password){
//         throw new AppError("password is required",400);
//     }
// })


// //* find user by email

// const user = await User.findOne({email: email}).select("+password");

// if(!user){
//     throw new AppError("credentials not matched",400)
// }

//* compare password

// const isPassMatched = await comparePassword(hashPassword, user.password);

// if(!isPassMatched){
//     throw new AppError("credentials not matched",400);
// }

// sendEmail({
//     to:user.email,
//     subject:"login Detected",
//     html: newLoginDetectedHtml({
//         full_name: user.full_name,
//         email:user.email,
//         loginTime: new Date(Date.now()),
//         device:req.headers["user-agent"]!!,

//     }),
// })