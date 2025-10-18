class ApiErrorResponse extends Error {
  constructor(statusCode, message = "falied", error = [], stack = "") {
    super(message); // calls the parent Error constructor
    this.statusCode = statusCode;
    this.isSuccess = false;
    this.error = error;
    this.message = message;
    this.data = null;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor); ///did not understand this part
    }
  }
}

export { ApiErrorResponse };
