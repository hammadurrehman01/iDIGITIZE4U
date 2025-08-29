import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const createEmroideryDigitizing = async (
  formName,
  data,
  token,
  orderId
) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/${WEBSITE_NAME}/${formName}/embroidery-digitizing${
        orderId && formName === "order" ? "/" + orderId : ""
      }`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message ||
          "An error occurred during submitting the form"
      );
    } else {
      console.error("Unexpected Error:", error);
      throw new Error("Something went wrong");
    }
  }
};

export const QuotationReturnTime = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/return_time`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};

export const QuotationUnit = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/unit`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};

export const QuotationLocation = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/embroidery_location`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
