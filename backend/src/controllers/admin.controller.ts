// //* get all admins

// export const getAllAdmins = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

// const users = await User.find({
//     role:{
//         $in:[Role.ADMIN,Role.SUPER_ADMIN]
//     }
// })
//     res.status(200).json({
//         message:"All users fetched",
//         success:"success",
//         status:true,
//         data:users,
//     })

// })
