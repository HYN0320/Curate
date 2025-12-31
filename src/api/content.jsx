import api from "./api";

// 요약 저장
export const saveContent = async (summaryData) => {
  return await api.post("/content/save", summaryData);
};

// 저장된 리스트 가져오기
export const getContentList = async () => {
  const res = await api.get("/content/list");
  return res.data;
};

// id 기반 상세 정보
export const getContentDetail = async (id) => {
  const res = await api.get(`/content/${id}`);
  return res.data;
};
