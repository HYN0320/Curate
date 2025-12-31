import api from "./api";

export const getCardDetail = async (id) => {
  const res = await api.get(`/summary/${id}`);
  return res.data;
};
