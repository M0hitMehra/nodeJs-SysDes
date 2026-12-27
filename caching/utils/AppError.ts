export class AppError extends Error {
  errorCode: string;
  statusCode: number;

  constructor(
    message: string,
    errorCode = "INTERNAL_ERROR",
    statusCode = 500,
  ) {
    super(message);
    this.name = "AppError";
    this.errorCode = errorCode;
    this.statusCode = statusCode;
  }
}
