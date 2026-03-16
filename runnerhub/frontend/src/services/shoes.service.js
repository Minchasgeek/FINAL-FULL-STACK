import api from "./api";

export const getShoes = async (params = {}) => {
  const response = await api.get("/shoes", { params });
  return response.data;
};

export const getShoeById = async (id) => {
  const response = await api.get(`/shoes/${id}`);
  return response.data;
};

export const createShoe = async (shoeData) => {
  const response = await api.post("/shoes", shoeData);
  return response.data;
};

export const updateShoe = async (id, shoeData) => {
  const response = await api.put(`/shoes/${id}`, shoeData);
  return response.data;
};

export const deleteShoe = async (id) => {
  const response = await api.delete(`/shoes/${id}`);
  return response.data;
};