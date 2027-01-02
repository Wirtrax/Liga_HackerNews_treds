import { formatDistanceToNow, differenceInDays, format } from "date-fns";
import { ru } from "date-fns/locale";

export function getReleaseDate(time?: number) {
  if (!time) return "";

  const publishDate = new Date(time);
  const now = new Date();

  if (differenceInDays(now, publishDate) > 3) {
    return format(publishDate, "dd.MM.yy");
  }

  return `опубликовано ${formatDistanceToNow(publishDate, {
    addSuffix: true,
    locale: ru,
  })}`;
}
