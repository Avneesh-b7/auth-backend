/*
Models are fancy constructors compiled from Schema definitions. An instance of a model is called a document. 
Models are responsible for creating and reading documents from the underlying MongoDB database.
*/

/*
id string pk
username string 
email string
fullname string 
avatar string 
coverimage string 
watchHistory objectId[] videos 
password string 
refreshtokekn string 
createdAt DATE
updatedAT DATE 
*/

import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ApiErrorResponse } from "../utils/api-error-resp.js";
import dotenv from "dotenv";
dotenv.config({ path: "../src/.env" });

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      require: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    fullname: {
      type: String,
      require: true,
      trim: true,
      index: true,
    },
    profilepic: {
      type: String,
      require: true,
    },
    coverimage: {
      type: String,
    },
    watchhistory: [
      {
        type: Schema.Types.ObjectId,
        ref: "VideoModel",
      },
    ],
    password: {
      type: String,
      require: [true, "password is required"], //pass an error kind of a message
    },
    refreshtoken: {
      type: String,
    },
  },
  { timestamps: true } //helps create createdat and pupdated at for evevry feild
);

UserSchema.pre("save", async function (next) {
  try {
    if (this.isModified("password") === false) return next();

    const salt_rounds = 10;
    this.password = await bcrypt.hash(this.password, salt_rounds);

    next();
  } catch (error) {
    next(error);
  }
});

UserSchema.methods.isPassSame = async function (pass_word) {
  try {
    return await bcrypt.compare(this.password, pass_word);
  } catch (error) {
    next(error);
  }
};

UserSchema.methods.generateAccessToken = async function () {
  return await jwt.sign(
    { _id: this._id, pass: this.password, email: this.email },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );
};

UserSchema.methods.generateRefreshToken = async function () {
  return await jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
  });
};

const UserModel = mongoose.model("UserModel", UserSchema);

export { UserModel };
