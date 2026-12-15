import cloudinary from "../config/cloudinary.config";
import AppError from "./AppError.utils";


//* upload image to cloudinary

export const uploadToCloudinary=(
    file:Express.Multer.File,
    dir:string= "profile_images"

):Promise<{public_id:string, path:string}>=>{

    return new Promise((resolve,reject)=>{
        const folder = `ghar-ko-khana/${dir}`

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type:"image",
                transformation:{
                    width:1000,
                    height:1000,
                    crop:"fill",
                    gravity:"auto",
                    fetch_format:"auto",
                },
            },
            (error,result)=>{
                if(error){
                    return reject(
                        new AppError("cloudinary upload failed",500)
                    )    
                }
                if(!result){
                    return reject(
                        new AppError("cloudinary returned no result",500)
                    )
                }
                resolve({
                    public_id:result.public_id,
                    path:result.secure_url,
                });
            }
        );

        uploadStream.end(file.buffer);

    });

};
