import { ApiErrorResponse } from "../utils/api-error-resp.js";
import { ApiSuccessResponse } from "../utils/api-success-resp.js";

async function healthCheckControllerA(req, res, next) {
  try {
    res
      .status(200)
      .json(
        new ApiSuccessResponse(
          200,
          "OK",
          "healthcheck successfull for A for path /a  "
        )
      );
  } catch (error) {
    next(error);
  }
}

async function healthCheckControllerB(req, res, next) {
  try {
    res
      .status(200)
      .json(
        new ApiSuccessResponse(
          200,
          "OK",
          "healthcheck successfull for B for path /b "
        )
      );
  } catch (error) {
    next(error);
  }
}
async function healthCheckController(req, res, next) {
  try {
    res
      .status(200)
      .json(
        new ApiSuccessResponse(
          200,
          "OK",
          "healthcheck successfull for general for path : / "
        )
      );
    // .json(req)
    // .json(res);
    // console.log("request object ----->");
    // console.log(req);
    // console.log("--------------------");
    // console.log("--------------------");
    // console.log("--------------------");
    // console.log("response object ----->");
    console.log(res);
  } catch (error) {
    next(error);
  }
}

export {
  healthCheckControllerA,
  healthCheckControllerB,
  healthCheckController,
};
