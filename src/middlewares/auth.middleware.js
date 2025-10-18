import { ApiErrorResponse } from "../utils/api-error-resp";

async function verifyJWT(req, res, next) {
  //extracts token from request
  const extracted_token =
    req.headers.authorization?.split(" ")[1] || req.cookies.access_token;

  if (!extracted_token) {
    return res.status(401).json({
      success: false,
      error: "not authorized",
    });
  }

  //cheks if that token is valid by extracting user _id from the token
  try {
    const decoded_token = jwt.verify(
      extracted_token,
      process.env.ACCESS_TOKEN_SECRET
    );
    //get that user from the db
    const user = await UserModel.findById(decoded_token?._id).select(
      "-password -refreshtoken"
    );

    if (!user) {
      throw new ApiErrorResponse(401, "user does not exist in the db !");
    }

    //attach user to the request object
    // basicaly we are creating a new parameter for the req object
    req.user = user;

    // do a next call to the next middleware
    next();
  } catch (error) {
    throw new ApiErrorResponse(401, "invalid access token provided");
  }
}

export { verifyJWT };
