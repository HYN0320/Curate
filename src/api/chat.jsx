import api from "./api";

// 채팅 요청
export const sendChatMessage = async (contentId, message) => {
  const res = await api.post("/chat/ask", {
    contentId,
    message,
  });
  return res.data;
};

// 채팅 히스토리
export const getChatHistory = async (contentId) => {
  const res = await api.get(`/chat/history/${contentId}`);
  return res.data;
};
