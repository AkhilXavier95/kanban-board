import { message } from "antd";

import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

declare module "axios" {
  export interface AxiosRequestConfig {
    /**
     * Show antd success toast on 2xx.
     * `undefined`: only for POST/PUT/PATCH/DELETE.
     * `true` / `false`: always / never.
     */
    showSuccessToast?: boolean;
    /** When true, do not show error toast (still rejects). */
    skipErrorToast?: boolean;
  }
}

const baseURL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_API_URL ?? "")
    : process.env.NEXT_PUBLIC_API_URL ?? "";

export const api = axios.create({
  baseURL,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
});

function pickSuccessText(response: AxiosResponse): string {
  const { data } = response;
  if (
    data &&
    typeof data === "object" &&
    "message" in data &&
    typeof (data as { message: unknown }).message === "string"
  ) {
    return (data as { message: string }).message;
  }
  return "Success";
}

function pickErrorText(error: AxiosError<{ message?: string }>): string {
  const fromBody = error.response?.data?.message;
  if (typeof fromBody === "string" && fromBody.trim()) return fromBody;
  if (error.response?.statusText) return error.response.statusText;
  return error.message || "Request failed";
}

function shouldShowSuccessToast(
  config: InternalAxiosRequestConfig,
): boolean {
  const method = config.method?.toUpperCase() ?? "GET";
  const isMutating = ["POST", "PUT", "PATCH", "DELETE"].includes(method);
  const flag = config.showSuccessToast;
  if (flag === true) return true;
  if (flag === false) return false;
  return isMutating;
}

api.interceptors.response.use(
  (response) => {
    if (typeof window !== "undefined" && shouldShowSuccessToast(response.config)) {
      message.success(pickSuccessText(response));
    }
    return response;
  },
  (error: AxiosError<{ message?: string }>) => {
    if (
      typeof window !== "undefined" &&
      !error.config?.skipErrorToast
    ) {
      message.error(pickErrorText(error));
    }
    return Promise.reject(error);
  },
);
