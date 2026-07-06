import axios from "axios";

const API = "http://127.0.0.1:8000/journal-vouchers";

export const getJournalVouchers = async () => {

  const response = await axios.get(`${API}/`);

  return response.data;

};

export const createJournalVoucher = async (data) => {

  const response = await axios.post(`${API}/`, data);

  return response.data;

};

export const updateJournalVoucher = async (id, data) => {

  const response = await axios.put(`${API}/${id}`, data);

  return response.data;

};

export const deleteJournalVoucher = async (id) => {

  const response = await axios.delete(`${API}/${id}`);

  return response.data;

};