import express from "express";
import { uploader } from "../middleware/multer.middleware";
import {register,verifyEmail,login} from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate} from "../middleware/validator.middleware";
import { registerUserSchema ,loginSchema} from "../validators/auth.validators";


const router = express.Router();


const upload = uploader();

//* register

router.post("/register",upload.single("profile_image"), validate(registerUserSchema),register)

//* verify Email

router.get("/verify-email",verifyEmail)


//* login

router.post("/login", validate(loginSchema), login);

export default router
