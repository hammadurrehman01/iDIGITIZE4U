import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getShareEarn = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/refer/earn-and-share`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
export const getRedeem = async (token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/refer/redeem-points`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const shareEarnClick = async (code, token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/customer/refer/click/${code}`
  );
  return await res.data;
};
