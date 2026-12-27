export class AppError extends Error {
    errorCode;
    statusCode;
    constructor(message, errorCode = "INTERNAL_ERROR", statusCode = 500) {
        super(message);
        this.name = "AppError";
        this.errorCode = errorCode;
        this.statusCode = statusCode;
    }
}
