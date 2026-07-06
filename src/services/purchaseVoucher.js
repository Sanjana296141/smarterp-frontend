import axios from "axios";

const API = "http://127.0.0.1:8000/purchase-vouchers";

export const getPurchaseVouchers = async () => {

  const response = await axios.get(`${API}/`);

  return response.data;

};

export const createPurchaseVoucher = async (data) => {

  const response = await axios.post(`${API}/`, data);

  return response.data;

};

export const updatePurchaseVoucher = async (id, data) => {

  const response = await axios.put(`${API}/${id}`, data);

  return response.data;

};

export const deletePurchaseVoucher = async (id) => {

  const response = await axios.delete(`${API}/${id}`);

  return response.data;

};