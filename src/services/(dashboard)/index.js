import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getDashboard = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/customer/dashboard`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res?.data;
};
