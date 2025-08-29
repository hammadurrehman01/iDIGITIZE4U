import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getWallet = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/wallet?page=1`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};
