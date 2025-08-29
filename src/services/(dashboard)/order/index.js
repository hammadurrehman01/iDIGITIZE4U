import { API_BASE_URL, WEBSITE_NAME } from "@/lib/environments";
import axios from "axios";

export const getOrder = async (data, token) => {
  if (data.order_status_id == 0) {
    delete data.order_status_id;
  }
  if (data?.order_by == null) {
    delete data.order_by;
  }
  const res = await axios.post(`${API_BASE_URL}/${WEBSITE_NAME}/order`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};

export const getOrderStatus = async (token) => {
  const res = await axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/order_status?websiteId=${3}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const getOrderByID = async (data, token) => {
  const res = await axios.get(`${API_BASE_URL}/${WEBSITE_NAME}/order/${data}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.data;
};

export const cancelOrder = async ({ id, token }) => {
  const res = axios.put(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/cancel/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const getOrderMessages = async (data, token) => {
  const res = axios.get(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/${data}/messages`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res;
};

export const postRequestRevision = async (id, data, token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/${id}/request-revision`,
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
export const rejectCustomOffer = async ({ id, token }) => {
  const res = await axios.put(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/${id}/reject-custom-offer`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};

export const orderFiles = async (order_id, value, message_id, token) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/download-all`,
    {
      order_id: order_id,
      value: value,
      message_id: message_id,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
export const submitReview = async ({ data, id, token }) => {
  const res = await axios.post(
    `${API_BASE_URL}/${WEBSITE_NAME}/order/${id}/review`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return await res.data;
};
