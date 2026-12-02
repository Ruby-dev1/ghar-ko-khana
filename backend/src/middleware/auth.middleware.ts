import { NextFunction,Response,Request } from "express";
import { Role } from "../types/role.enum";
import AppError from "../utils/AppError.utils";
import {verifyJwtToken} from "../utils/jwt.utils";
import ENV_CONFIG from "../config/env.config";

export const authenticate = (roles?:Role[])=>{
    return (req:Request, res:Response, next:NextFunction)=>{

        try{

            //Authentication header/cookies

            //* 1. get access_token

            const cookies = req.cookies;
            console.log(cookies);
            const access_token= cookies["access_token"];

            if(!access_token){
                throw new AppError("unauthorized , login required",401)
            }


        //* 2. verify access token

        const decoded_data = verifyJwtToken(access_token);

        if(!decoded_data){
            throw new AppError("Invalid token. Login required",401);
        }

        console.log(decoded_data);

        //* 3. check token expiry

        if(decoded_data.exp *1000<=Date.now()){

            //* clear cookie

            res.clearCookie("access_token",{
                httpOnly:ENV_CONFIG.NODE_ENV==="development"?false:true,
                secure:ENV_CONFIG.NODE_ENV==="development"?false:true,
                maxAge:7*24*60*60*1000,
                sameSite:ENV_CONFIG.NODE_ENV==="development"? "lax": "none",
            });
            throw new AppError("Token expired.Access denied",401);
        }

        //* 4. check role

        if(roles && roles.length>0 && !roles.includes(decoded_data.role)){

            throw new AppError("unauthorized. Access denied.",403);
        }

        req.user={
            _id:decoded_data._id,
            email:decoded_data.email,
            role:decoded_data.role,
        }

        next();
        }
    catch(error){
        next(error);

    }

};
};
