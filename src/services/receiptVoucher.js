import axios from "axios";

const API = "http://127.0.0.1:8000/receipt-vouchers";

export const getReceiptVouchers = async () => {

    const response = await axios.get(`${API}/`);

    return response.data;

};

export const createReceiptVoucher = async (data) => {

    const response = await axios.post(`${API}/`, data);

    return response.data;

};

export const updateReceiptVoucher = async (id, data) => {

    const response = await axios.put(`${API}/${id}`, data);

    return response.data;

};

export const deleteReceiptVoucher = async (id) => {

    const response = await axios.delete(`${API}/${id}`);

    return response.data;

};