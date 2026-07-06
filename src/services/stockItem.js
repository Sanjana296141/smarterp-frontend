import API from "./api";

export const getStockItems = async () => {

    const response = await API.get("/stock-items");

    return response.data;

};

export const createStockItem = async (item) => {

    const response = await API.post("/stock-items", item);

    return response.data;

};

export const updateStockItem = async (id, item) => {

    const response = await API.put(`/stock-items/${id}`, item);

    return response.data;

};

export const deleteStockItem = async (id) => {

    const response = await API.delete(`/stock-items/${id}`);

    return response.data;

};