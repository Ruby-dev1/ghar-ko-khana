import jwt from "jsonwebtoken"
import { IJwtpayload,IJwtReturn } from "../types/global"
import ENV_CONFIG from "../config/env.config";

//* generate token
export const generateJwtToken = (payload:IJwtpayload)=>{
    try{
        return jwt.sign(payload,ENV_CONFIG.JWT_SECRET,{

             expiresIn:ENV_CONFIG.JWT_EXPIRES_IN as any,
        }
           
        )
    }
    catch(error){
    console.log(error);
    throw(error);
}
}

//* verify jwt Tojken

export const verifyJwtToken = (token:string):IJwtReturn=>{
    try{
        return jwt.verify(token,ENV_CONFIG.JWT_SECRET) as IJwtReturn;
    }
    catch(error){
            console.log(error)
            throw(error);
    }
}
