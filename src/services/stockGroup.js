import API from "./api";

export const getStockGroups = async () => {
  const response = await API.get("/stock-groups");
  return response.data;
};

export const createStockGroup = async (group) => {
  const response = await API.post("/stock-groups", group);
  return response.data;
};

export const updateStockGroup = async (id, group) => {
  const response = await API.put(
    `/stock-groups/${id}`,
    group
  );

  return response.data;
};

export const deleteStockGroup = async (id) => {
  const response = await API.delete(
    `/stock-groups/${id}`
  );

  return response.data;
};