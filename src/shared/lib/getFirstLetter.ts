/**
  Возвращает первые буквы каждого слова во входной строке
  Если указан лимит, возвращаются только первые 'limit' букв
  @param input Входная строка
  @param limit Опциональный лимит на количество возвращаемых букв
  @returns Строка, состоящая из первых букв каждого слова во входной строке
 */

export function getFirstLetters(input: string, limit?: number): string {
  const words = input
    .split(/[\s,;:.!?()"'-]+/)
    .filter((word) => word.length > 0);
  const letters = words.map((word) => word[0] || "");

  if (limit !== undefined && limit > 0) {
    return letters.slice(0, limit).join("");
  }

  return letters.join("");
}
