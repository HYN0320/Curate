import api from "./api";  // 토큰 자동 포함됨

// TEXT 요약
export const summarizeText = async (text) => {
  console.log("summarizeText 호출됨");
  console.log("현재 토큰:", localStorage.getItem("token"));
  const res = await api.post("/summary/text", { text });
  console.log("요청 헤더:", res.config?.headers);
  return res.data;
};

// URL 요약
export const summarizeUrl = async (url) => {
  const res = await api.post("/summary/url", { url });
  return res.data;
};

// PDF 요약
export const summarizePdf = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/summary/pdf", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// 자동 리서치
export const research = async (topic) => {
  const res = await api.post("/summary/research", { topic });
  return res.data;
};
// 카드 상세 조회
export const getCardDetail = async (cardId) => {
  const res = await api.get(`/summary/${cardId}`);
  return res.data;
};

