import { HttpError } from './http-client';

interface BackendErrorResponse {
  message?: string | string[];
  error?: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}

export class ErrorHandler {
  static extractErrorMessage(error: unknown): string {
    if (this.isHttpError(error)) {
      return error.message;
    }

    if (error instanceof Error) {
      return error.message;
    }

    if (this.isBackendErrorResponse(error)) {
      return this.formatBackendError(error);
    }

    return 'An unexpected error occurred';
  }

  static isHttpError(error: unknown): error is HttpError {
    return (
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      'status' in error
    );
  }

  private static isBackendErrorResponse(error: unknown): error is BackendErrorResponse {
    return (
      typeof error === 'object' &&
      error !== null &&
      ('message' in error || 'error' in error)
    );
  }

  private static formatBackendError(error: BackendErrorResponse): string {
    if (Array.isArray(error.message)) {
      return error.message.join(', ');
    }

    if (typeof error.message === 'string' && error.message.trim()) {
      return error.message;
    }

    if (error.error && typeof error.error === 'string') {
      return error.error;
    }

    if (error.errors && typeof error.errors === 'object') {
      const validationErrors = Object.values(error.errors)
        .flat()
        .filter((msg): msg is string => typeof msg === 'string');
      if (validationErrors.length > 0) {
        return validationErrors.join(', ');
      }
    }

    return 'An error occurred';
  }

  static processError(error: unknown, defaultMessage: string = 'An error occurred'): HttpError {
    const message = this.extractErrorMessage(error);

    if (this.isHttpError(error)) {
      return error;
    }

    if (this.isBackendErrorResponse(error)) {
      return {
        message,
        status: error.statusCode || 500,
        errors: error.errors,
      };
    }

    return {
      message: message || defaultMessage,
      status: 0,
    };
  }
}
