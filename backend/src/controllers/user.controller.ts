import User from "../models/user.model";
import {Request,Response,NextFunction} from "express"
import AppError from "../utils/AppError.utils";
import { catchAsync } from "../utils/catchAsync.utils";
import { Role } from "../types/role.enum";


//* get all users

export const getAll = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const users = await User.find({role:Role.USER})
    res.status(200).json({
        message:"ALL users fetched",
        status:"success",
        success:true,
        data:users,
    })


})

//* get all admins

export const getAllAdmins = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

const users = await User.find({
    role:{
        $in:[Role.ADMIN,Role.SUPER_ADMIN]
    }
})
    res.status(200).json({
        message:"All users fetched",
        success:"success",
        status:true,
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
        message:`user by ${id} is fetched`,
        success:true,
        status:"success",
        data:user,
    })
})