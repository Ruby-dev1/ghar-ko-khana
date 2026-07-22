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
    },

    password: {
      type: String,
      required: [true, "password is required"],
      minLength: [6, "password must be atleast 6 characters long"],
      trim: true,
      select: false,
    },

    profile_image: {
      type: ImageSchema,
      required: false,
    },

    phone: {
      type: String,
      required: [true, "phone number is required"],
      minLength: [10, "phone number should be  10 characters long"],
      unique: true,
    },
    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
    },
  },

  { timestamps: true },
);


//* User model

const User = mongoose.model<IUser>("User", UserSchema);
export default User;