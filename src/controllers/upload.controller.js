import dotenv, { config } from "dotenv";
import { s3Client } from "../utils/aws-configure.js";
import { PutObjectCommand } from "@aws-sdk/client-s3";

dotenv.config({ path: "../.env" });
//use process.env after configuring and importing dotenv

// uploads file on disk
const uploadFileController = async function (req, res, next) {
  try {
    // check if file is uploaded
    if (!req.file) {
      console.log(req.file);

      return res.status(400).json({
        success: false,
        error: "No file was uploaded",
      });
    }

    // display sucess message
    res.status(200).json("file uploaded sucessfully to disk!");
    console.log("details of the file -->");
    console.log(req.file);
    next();
  } catch (err) {
    next(err);
  }
};

// uploads files in mem
const uploadFileInMemController = async function (req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Extract file info
    const { originalname, buffer, mimetype } = req.file;
    console.log(req.file);

    // Generate a unique file name for S3
    const fileKey = `uploads/${Date.now()}-${originalname}`;

    //uploading to s3
    const send_to_s3 = await s3Client.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileKey,
        Body: buffer,
        ContentType: mimetype,
      })
    );

    console.log("S3 Upload Success:", send_to_s3);

    return res.status(200).json({
      message: "File uploaded to S3 successfully!",
      fileKey,
      s3Url: `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`,
    });
  } catch (error) {
    console.error("S3 Upload Error:", error);
    next(error);
  }
};

export { uploadFileController, uploadFileInMemController };
