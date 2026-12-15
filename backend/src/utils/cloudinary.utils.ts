import cloudinary from "../config/cloudinary.config";
import AppError from "./AppError.utils";


//* upload image to cloudinary

export const uploadToCloudinary=(
    file:Express.Multer.File,
    dir:"profile_images"

):Promise<{public_id:string, path:string}>=>{

    return new Promise((resolve,reject)=>{
        const folder = `ghar-ko-khana/${dir}`

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type:"image",
                transformation:{
                    width:1000,
                    height:100,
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

//* Delete image from cloudinary


export const deleteFile = async(public_id:string)=>{
    try{
        const result = await cloudinary.uploader.destroy(public_id)
        if(result.result!="ok"&& result.result!="Not Found"){
            throw new AppError("Failed to delete image",500)
        }

    }
    catch(error){
        throw new AppError("something went wrong when deleting image",500)
    }
};