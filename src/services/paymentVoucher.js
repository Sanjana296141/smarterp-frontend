import axios from "axios";

const API = "http://127.0.0.1:8000/payment-vouchers";

export const getPaymentVouchers = async () => {
  const response = await axios.get(`${API}/`);
  return response.data;
};

export const createPaymentVoucher = async (data) => {
  const response = await axios.post(`${API}/`, data);
  return response.data;
};

export const updatePaymentVoucher = async (id, data) => {
  const response = await axios.put(`${API}/${id}`, data);
  return response.data;
};

export const deletePaymentVoucher = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};