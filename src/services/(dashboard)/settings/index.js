import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const updateProfile = async (data, token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/customer/update-profile`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
export const changePassword = async (data, token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/customer/change-password`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
