import { Router } from "express";
import {
  uploadFileController,
  uploadFileInMemController,
} from "../controllers/upload.controller.js";
import { multerUploader, multerInMemUploader } from "../utils/multer.js";

const uploadFileRouter = Router();

// uploads on disk
uploadFileRouter
  .route("/local")
  .post(multerUploader.single("imagefile"), uploadFileController); // this "file" in .single is basically the form feild
// so whenever the user uploads file in postman name it as "file" other wise in ui it should in file feid somewhere
//still somewhat unclear lol

// uploads on s3
uploadFileRouter
  .route("/s3")
  .post(multerInMemUploader.single("imagefile"), uploadFileInMemController); // this "file" in .single is basically the form feild

export { uploadFileRouter };
