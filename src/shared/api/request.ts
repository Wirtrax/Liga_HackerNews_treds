import type { z } from "zod";
import axios from "axios";
import type { AxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

/**
 * Класс ошибки API с дополнительным полем status
 * @param message Сообщение об ошибке
 * @param status HTTP-статус ошибки (если доступен)
 * @param options Дополнительные параметры ошибки (необязательный параметр)
 */
export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number, options?: ErrorOptions) {
    super(message, options);
    this.name = "ApiError";
    this.status = status;
  }
}

api.interceptors.response.use(undefined, (error: unknown) => {
  if (axios.isCancel(error) || !axios.isAxiosError(error)) {
    return Promise.reject(error);
  }

  const status = error.response?.status;
  const message = status
    ? `Request failed with status code ${status}`
    : error.message;

  return Promise.reject(new ApiError(message, status, { cause: error }));
});

/**
 *
 * @param endpoint Эндпоинт для запроса данных
 * @param config Конфигурация запроса Axios (необязательный параметр)
 * @param schema Схема Zod для валидации данных ответа
 * @returns Данные ответа типа T
 */
export async function request<T>(
  endpoint: string,
  schema: z.ZodType<T>,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { data } = await api.get<T>(endpoint, config);
  return schema.parse(data);
}
