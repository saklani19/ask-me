export type ErrorDetails = {
  [key: string]: unknown;
};

export class AppError extends Error {
  statusCode: number;
  details: ErrorDetails | undefined;

  constructor(message: string, statusCode: number = 500, details?: ErrorDetails) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: ErrorDetails) {
    super(message, 400, details);
    this.name = "ValidationError";
  }
}

export class ApiError extends AppError {
  serviceName: string;

  constructor(message: string, serviceName: string, details?: ErrorDetails) {
    super(message, 502, details);
    this.name = "ApiError";
    this.serviceName = serviceName;
  }
}
