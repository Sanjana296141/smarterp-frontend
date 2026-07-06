import API from "./api";

export const getCompanies = async () => {
  const response = await API.get("/companies");
  return response.data;
};

export const createCompany = async (company) => {
  const response = await API.post("/companies", company);
  return response.data;
};

export const updateCompany = async (id, company) => {
  const response = await API.put(`/companies/${id}`, company);
  return response.data;
};

export const deleteCompany = async (id) => {
  const response = await API.delete(`/companies/${id}`);
  return response.data;
};

export const selectCompany = async (companyId) => {
  const response = await API.post(
    `/user/select-company/${companyId}`
  );

  return response.data;
};