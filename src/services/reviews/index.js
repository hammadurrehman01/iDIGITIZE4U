import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getReviews = async (data) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/review?page=${data.pageParam}&per_page=5${data.sort ? "&sort=" + data.sort : ""}`
  );
  return await res?.data;
};
