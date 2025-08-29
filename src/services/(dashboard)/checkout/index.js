import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getCheckout = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/checkout`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const payByStripe = async ({ orderData, token }) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/pay/stripe`,
    orderData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res?.data;
};
export const payByWallet = async ({ orderData, token }) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/pay/wallet`,
    orderData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res?.data;
};
