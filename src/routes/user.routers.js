import { Router } from "express";
import {
  registerUserController,
  validateRegister,
} from "../controllers/registeruser.controller.js";
import { multerInMemUploader } from "../utils/multer.js";
import { uploadFileInMemController } from "../controllers/upload.controller.js";
import { logoutUser } from "../controllers/registeruser.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.route("/register").post(
  multerInMemUploader.single("profilepic"),
  // uploadFileInMemController,
  validateRegister,
  registerUserController
);

// userRouter
//   .route("/register")
//   .post(uploadFileInMemController, validateRegister, registerUserController);

//secured routes
userRouter.route("/logout").post(verifyJWT, logoutUser);

export { userRouter };
