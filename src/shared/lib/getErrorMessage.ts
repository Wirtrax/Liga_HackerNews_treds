import { z } from "zod";

/**
 * Преобразует перехваченную ошибку в текст сообщения
 *
 * @param error - Значение из блока `catch`. Может быть любого типа
 * @returns Для `ZodError` список проблем валидации, для `Error` его `message`,
 * в остальных случаях строковое представление значения
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof z.ZodError) return z.prettifyError(error);
  if (error instanceof Error) return error.message;

  return String(error);
}
