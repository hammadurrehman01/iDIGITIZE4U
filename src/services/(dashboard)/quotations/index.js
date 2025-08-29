import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getQuotation = async (data, token) => {
  if (data.quotation_status_id == 0) {
    delete data.quotation_status_id;
  }
  if (data.order_by == null) {
    delete data.order_by;
  }
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/quotation`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const postQuotationMsg = async (formName, id, data, token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/${formName}/${id}/messages`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
export const quotationFiles = async (data, token, formName) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/${formName}/download-all`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
export const quotationFilesDelete = async (data, token) => {
  const res = await axios.delete(
    `${API_BASE_URL}/${WEBSITE_NAME}/delete-file/${data}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const getQuotationStatus = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/quotation_status?websiteId=${3}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const cancelQuotation = async ({ id, token }) => {
  const res = axios.put(
    `${API_BASE_URL}/${WEBSITE_NAME}/quotation/${id}/cancel`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const convertToOrder = async ({ data, token }) => {
  let quoteData = {
    quotations: data,
  };
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/quotation/convert-to-order`,
    quoteData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const getQuotationByID = async (data, token) => {
  const res = axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/quotation/${data}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res;
};
export const getQuotationMessages = async (data, token) => {
  const res = axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/quotation/${data}/messages`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res;
};
