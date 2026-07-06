import API from "./api";

export const getLedgers = async () => {
  const response = await API.get("/ledgers");
  return response.data;
};

export const createLedger = async (ledger) => {
  const response = await API.post("/ledgers", ledger);
  return response.data;
};

export const updateLedger = async (id, ledger) => {
  const response = await API.put(`/ledgers/${id}`, ledger);
  return response.data;
};

export const deleteLedger = async (id) => {
  const response = await API.delete(`/ledgers/${id}`);
  return response.data;
};