import User from "../models/user.model";
import {Request,Response,NextFunction} from "express"
import AppError from "../utils/AppError.utils";
import { catchAsync } from "../utils/catchAsync.utils";
import { Role } from "../types/role.enum";



//* getMyProfile

export const getMyProfile = catchAsync(async(req:Request, res:Response,next:NextFunction)=>{

    const user = await User.findById(req.user?._id);

    if(!user){
        throw new AppError("User not found",404)
    }

    res.status(200).json({
        message:"profile fetched successfully",
        success:true,
        status:"success",
        data:user,
    })
})


//* updateMyProfile

export const updateMyProfile = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const user = await User.findById(req.user?._id);

    if(!user){
        throw new AppError("user not found",404)
    }
    res.status(200).json({
        message:"profile fetched successfully",
        success: true,
        status:"success",
        data:user

    })
})


//* get all users

export const getAllUsers = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const users = await User.find({role:Role.USER})
    res.status(200).json({
        message:"ALL users fetched",
        status:"success",
        success:true,
        data:users,
    })


})



//* get user by id 

export const getbyID = catchAsync(async(req:Request,res:Response, next:NextFunction)=>{


    const {id} = req.params;
    const user = await User.findOne({_id:id});

    if(!user){
        throw new AppError("user not found",404)
    }

    res.status(200).json({
        message:`user by id ${id} is fetched`,
        success:true,
        status:"success",
        data:user,
    })
})