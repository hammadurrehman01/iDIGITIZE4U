import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getCoupons = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/coupon`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res?.data;
};
