import axios from "axios";

const API = "http://127.0.0.1:8000/units";

export const getUnits = async () => {
  const response = await axios.get(`${API}/`);
  return response.data;
};

export const createUnit = async (data) => {
  const response = await axios.post(`${API}/`, data);
  return response.data;
};

export const updateUnit = async (id, data) => {
  const response = await axios.put(`${API}/${id}`, data);
  return response.data;
};

export const deleteUnit = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};