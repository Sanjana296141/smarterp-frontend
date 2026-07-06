import API from "./api";

export const registerUser = async (userData) => {
  const response = await API.post(
    "/auth/register",
    userData
  );

  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post(
    "/auth/login",
    userData
  );

    console.log(response.data);

  localStorage.setItem(
    "token",
    response.data.access_token
  );

  return response.data;
};