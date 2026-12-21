import { map, OperatorFunction } from 'rxjs';

export interface ApiResponse<T> {
  success: boolean;
  message?: string | null;
  data?: T;
  errorCode?: string;
  errors?: Record<string, string[]>;
  traceId?: string;
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly errors?: Record<string, string[]>,
  ) {
    super(message);
  }
}

export function unwrap<T>(): OperatorFunction<ApiResponse<T>, T> {
  return map((res) => res.data as T);
}