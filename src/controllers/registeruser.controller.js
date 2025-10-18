// testing
// const registerUserController = async function (req, res, next) {
//   const { name, surname, profilepic } = req.body;
//   console.log(name);
//   console.log(surname);
//   console.log(profilepic);
//   res.status(200).send({ data: "sucessfully printed things on console" });
// };
import { check, validationResult, body } from "express-validator";
import { UserModel } from "../models/users.models.js";
import { ApiErrorResponse } from "../utils/api-error-resp.js";
import { ApiSuccessResponse } from "../utils/api-success-resp.js";
import { uploadFileInMemController } from "./upload.controller.js";
import jwt from "jsonwebtoken";

const validateRegister = [
  //username
  body("username").trim().notEmpty().withMessage("Username is required"),

  // fullname
  body("fullname").trim().notEmpty().withMessage("Full name is required"),

  // email
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  // password
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),

  // profilepic (optional field)
  body("profilepic").optional(),
];

const registerUserController = async function (req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    throw new ApiErrorResponse(
      400,

      "inappropriate field values -- please enter values again"
    );
  }

  const { username, fullname, email, profilepic, password } = req.body;

  uploadFileInMemController(req, res, next);

  // see if the username /email already exists on the db
  const user_exists = await UserModel.findOne({
    $or: [{ username }, { email }],
  });

  if (user_exists) {
    throw new ApiErrorResponse(
      401,
      "user already exists based on username or email"
    );
  }

  // if not then register user , take the profile pic and upload it to s3
  if (profilepic) {
  }

  // send resp and console log saying user has registered
  const new_user = await UserModel.create({
    username,
    email,
    fullname,
    profilepic: "in s3 url should come here",
    password,
  });
  if (!new_user) {
    throw new ApiErrorResponse(
      500,
      "somethign went wrong while registering user "
    );
  }

  return res.status(201).send({ "user sucefully registered--> ": new_user });
};

const generateAccessRefreshToken = async function (user_id) {
  try {
    const user = await UserModel.findById(user_id);

    if (!user) {
      throw new ApiErrorResponse(404, "user not found in db");
    }

    // generate access and refresh tkens for that user id
    user.access_token = await user.generateAccessToken();
    user.refresh_token = await user.generateRefreshToken();

    //save the refresh token in the db
    user.save({ validateBeforeSave: false });

    return {
      access_token: user.access_token,
      refresh_token: user.refresh_token,
    };
  } catch (error) {
    next(error);
  }
};

const loginUser = async function (req, res, next) {
  try {
    // get data from body of the request
    const { email, password } = req.body;
    //validate
    if (!email || !password) {
      throw new ApiErrorResponse(400, "email and password are required");
    }

    // check if user exists
    const user = await UserModel.findOne({ email });
    if (!user) {
      throw new ApiErrorResponse(404, "user not found");
    }

    // check if password is correct
    const isPassSame = await user.isPassSame(password);
    if (!isPassSame) {
      throw new ApiErrorResponse(401, "password is incorrect");
    }

    // generate access and refresh tokens
    const { access_token, refresh_token } = await generateAccessRefreshToken(
      user._id
    );

    const options = {
      expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    };

    return res
      .status(200)
      .cookie("refresh_token", refresh_token, options)
      .cookie("access_token", access_token, options)
      .json({ user, access_token, refresh_token });
  } catch (error) {
    next(error);
  }
};

const renewAccessToken = async function (req, res, next) {
  // check if user has hit the path of /reftoken
  // if he has then check if he has a refresh token in the request
  const incoming_refresh_token = req.cookies.refresh_token;
  if (!incoming_refresh_token) {
    throw new ApiErrorResponse(401, "refresh token not found");
  }
  // check if this is the right refresh token by users _id

  try {
    const decoded_token = jwt.verify(
      incoming_refresh_token,
      process.env.REFRESH_TOKEN_SECRET
    );
    //get user id from refresh token
    const maybe_user = await UserModel.findById(decoded_token?._id);
    if (!maybe_user) {
      throw new ApiErrorResponse(401, "ref token is not valid");
    }

    //generate new access and refresh token for this user id
    const { access_token, refresh_token: new_refresh_token } =
      await generateAccessRefreshToken(maybe_user._id);
    // add the refresh token to the db
    const options = {
      expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    };

    UserModel.findOneAndUpdate(
      { _id: maybe_user._id },
      { refresh_token: new_refresh_token },
      { new: true }
    );

    return res
      .status(200)
      .cookie("refresh_token", new_refresh_token, options)
      .cookie("access_token", access_token, options)
      .json({
        access_token,
        new_refresh_token,
        data: "acces token has been renewed successfully",
      });
  } catch (error) {
    next(error);
  }
};

const logoutUser = async function (req, res, next) {
  try {
    await UserModel.findOneAndUpdate(
      req.user._id,
      { refresh_token: undefined },
      { new: true }
    );

    const options = {
      expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    };

    return res
      .status(200)
      .clearCookie("refreshToken", options)
      .clearCookie("accessToken", options)
      .json({ data: "user has been logged out successfully" });
  } catch (error) {
    throw new ApiErrorResponse(500, "token could not be refreshed !!");
  }
};

export {
  registerUserController,
  validateRegister,
  generateAccessRefreshToken,
  loginUser,
  renewAccessToken,
  logoutUser,
};
