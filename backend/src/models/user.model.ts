import mongoose, { Schema, Document } from "mongoose";
import { Role } from "../types/role.enum";
import { IImage } from "../types/global";
import ImageSchema from "./image.model";

//* Interface

export interface IUser extends Document {
  full_name: string;
  email: string;
  password: string;
  profile_image: IImage;
  phone: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;

  is_email_verified: boolean;
  email_verification_token?:string;
  email_verification_expiry?:Date;
}

//* User schema

const UserSchema = new Schema<IUser>(
  {
    full_name: {
      type: String,
      required: [true, "full_name is required"],
      minLength: [3, "name must be atleast 3 characters long"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
      minlength: [8, "password must be at least 8 characters long"],
      select: false,
    },

    profile_image: {
      type: ImageSchema,
      required: false,
    },

    phone: {
      type: String,
      required: [true, "phone number is required"],
      minlength: [10, "phone number must be at least 10 characters"],
      unique: true,
      trim: true,
    },

    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
    },

    is_email_verified:{
      type:Boolean,
      default:false,
    },
    email_verification_token:{
      type:String,
      select:false,
    },
    email_verification_expiry:{
      type:Date,
      select:false,
    }
  },

  { timestamps: true },
);

//* User model

const User = mongoose.model<IUser>("User", UserSchema);
export default User;
