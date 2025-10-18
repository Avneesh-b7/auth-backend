class ApiSuccessResponse {
  constructor(status_code, data, message = "success") {
    this.status_code = status_code;
    this.data = data;
    this.message = message;
    this.isSuccess = status_code <= 399;
  }
}

export { ApiSuccessResponse };

// const some_res = new ApiSuccessResponse(200, "OK", "testtesttest");

// console.log(JSON.stringify(some_res));
