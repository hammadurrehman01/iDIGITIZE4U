export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export const WEBSITE_NAME = process.env.NEXT_PUBLIC_WEBSITE_NAME;

export const BASE_URL =
  process.env.NODE_ENV === "production"
    ? `${process.env.NEXT_PUBLIC_BASE_PRODUCTION_URL}`
    : process.env.NEXT_PUBLIC_BASE_LOCAL_URL;
