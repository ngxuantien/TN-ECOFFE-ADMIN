import { ApiError } from "./api-response"

export function getErrorMessage(error: unknown): string {
  if(!(error instanceof ApiError)) return "Đã có lỗi xảy ra, vui lòng thử lại sau.";
  return Object.values(error.errors ?? {})[0]?.[0] ?? error.message;
}