import { S3Client } from "@aws-sdk/client-s3";

import dotenv from "dotenv";
dotenv.config({ path: "src/.env" });

//configuring an s3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  },
});

console.log(process.env.AWS_ACCESS_KEY_ID);

export { s3Client };
