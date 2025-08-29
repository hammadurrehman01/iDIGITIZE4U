import { clsx } from "clsx";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const normalizeShortNumber = (value) => {
  if (value && value.length <= 4) {
    return null;
  }
  return value ?? null;
};

export const convertToSlug = (path) => {
  return path.replaceAll(" ", "-").toLowerCase();
};

export const convertToName = (slug) => {
  return slug
    ?.split("-")
    ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    ?.join(" ");
};

export const removeInlineStyles = (html) => {
  // This regex targets only font-family definitions inside style attributes
  return html.replace(/font-family:[^;"]*(;|")/g, "");
};

export const getRelativeTime = (date) => {
  dayjs.extend(relativeTime);

  return dayjs(date).fromNow();
};

export const imageBlurURL = () => {
  return "data:image/webp;base64,UklGRiACAABXRUJQVlA4WAoAAAAgAAAANgAAJAAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggMgAAAHADAJ0BKjcAJQA/cbjUY7SuqiaiqAKQLglpAAAT8ZEj/QRaAAD+6xkI5IFMphtQAAAA";
};

export const imageExtensions = [".jpg", ".jpeg", ".png", ".gif"];
