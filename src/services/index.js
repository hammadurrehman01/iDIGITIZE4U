import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getHome = async () => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}`);
  return await res?.data;
};
export const getSitemap = async (params) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/sitemap/${params}`
  );
  return await res?.data;
};
