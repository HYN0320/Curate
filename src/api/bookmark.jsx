import api from "./api";

// 북마크 토글
export const toggleBookmark = async (cardId) => {
  const res = await api.post(`/bookmark/toggle/${cardId}`);
  return res.data; // true = bookmarked, false = unbookmarked
};

// 북마크 확인
export const checkBookmark = async (cardId) => {
  const res = await api.get(`/bookmark/check/${cardId}`);
  return res.data; // true / false
};

// 북마크 목록 조회
export const getBookmarkList = async () => {
  const res = await api.get(`/bookmark/list`);
  return res.data;
};

// 북마크 수정
export const updateCard = async (cardId, updatedData) => {
  const res = await api.put(`/bookmark/update/${cardId}`, updatedData);
  return res.data; // 업데이트된 카드 정보
};

// 북마크 삭제
export const deleteCard = async (cardId) => {
  const res = await api.delete(`/bookmark/delete/${cardId}`);
  return res.data; // 삭제된 카드 정보
};

// 메모 추가
export const addMemo = async (cardId, memoContent) => {
  const res = await api.post(`/bookmark/memo/add/${cardId}`, { content: memoContent });
  return res.data; // 추가된 메모
};

// 메모 수정
export const updateMemo = async (memoId, memoContent) => {
  const res = await api.put(`/bookmark/memo/update/${memoId}`, { content: memoContent });
  return res.data; // 수정된 메모
};

// 메모 삭제
export const deleteMemo = async (memoId) => {
  const res = await api.delete(`/bookmark/memo/delete/${memoId}`);
  return res.data; // 삭제된 메모
};

// 메모 목록 조회
export const getMemoList = async (bookmarkId) => {
  const res = await api.get(`/bookmark/memo/list/${bookmarkId}`);
  return res.data; // 메모 목록
};
