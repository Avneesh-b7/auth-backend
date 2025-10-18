// create express app and add port
//add middlewares - json allow , url encoded , static  , cors
//connect to db using mongoose -- set up db in db folder an dalso db on atlas
// create a standardized api resp class success and error

//imports
import { myApp } from "./app.js";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDb } from "./db/db.connection.js";

//configs
dotenv.config({ path: "src/.env" });
const port = process.env.PORT; // console.log(process.env.PORT);

// app starts
myApp.listen(port, () => {
  console.log(`this app is listening on port ${port}`);
  console.log(`---trying to connect to db ---`);
  connectDb();
});

//add middlewares
myApp.use(express.json({ limit: "16kb" }));
myApp.use(express.urlencoded({ extended: true }));
myApp.use(express.static("src/public/"));
myApp.use(
  cors({
    origin: `http://localhost:${port}`, // Replace with your frontend's localhost URL and port
    credentials: true,
  })
);

// routers
//A router behaves like middleware itself, so you can use it as an argument to app.use()
import { healthCheckRouter } from "./routes/healthcheck.routers.js";
import { userRouter } from "./routes/user.routers.js";

// import { uploadFileRouter } from "./routes/upload.routers.js";
// myApp.use("/upload", uploadFileRouter);// test routing for s3 uploads

myApp.use("/api/v1/healthcheck", healthCheckRouter); //health check route
myApp.use("/api/v1/users", userRouter); //can register and login users
