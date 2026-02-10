export interface IApiResponse<T = any> {
  is_success: boolean;
  official_email: string;
  data?: T;
  error_code?: string;
  error_message?: string;
}

export class ApiResponse<T = any> implements IApiResponse<T> {
  is_success: boolean;
  official_email: string;
  data?: T;
  error_code?: string;
  error_message?: string;

  constructor(
    is_success: boolean,
    official_email: string,
    data?: T,
    error_code?: string,
    error_message?: string
  ) {
    this.is_success = is_success;
    this.official_email = official_email;
    this.data = data;
    this.error_code = error_code;
    this.error_message = error_message;
  }

  static success<T>(data: T, email: string = process.env.OFFICIAL_EMAIL || "demo@chitkara.edu.in"): ApiResponse<T> {
    return new ApiResponse(true, email, data);
  }

  static error(
    error_code: string,
    error_message: string,
    email: string = process.env.OFFICIAL_EMAIL || "demo@chitkara.edu.in"
  ): ApiResponse<any> {
    return new ApiResponse(false, email, undefined, error_code, error_message);
  }
}