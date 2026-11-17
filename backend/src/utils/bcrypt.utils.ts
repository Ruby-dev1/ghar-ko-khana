import bcrypt from "bcrypt";

//* hashPassword

export const hashPassword = async (password: string)=>{

    try{
            const salt = await bcrypt.genSalt(10)

    return await bcrypt.hash(password,salt);

    }
    catch(error){
        console.log(error);
        throw error;
    }


}

//* compare password

export const comparePassword = async(password:string, hash:string)=>{

    try{
        return await bcrypt.compare(password,hash);

    }
    catch(error){

        throw error;
    }
}