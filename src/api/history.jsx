import api from "./api";

export const getHistoryList = async () => {
  const res = await api.get("/history/list");
  return res.data;
};
