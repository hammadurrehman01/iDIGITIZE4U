import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const removeCartItem = async ({ id, token }) => {
  const res = await axios.delete(
    `${API_BASE_URL}/${WEBSITE_NAME}/customer/cart/remove/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const getCartItems = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/customer/cart`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};
export const getCartOrder = async (data, token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/${data}/view`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
