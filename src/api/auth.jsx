import api from "./api";

// 로그인
export const login = async (email, password) => {
  return await api.post("/auth/login", { email, password });
};

// 회원가입
export const signup = async (email, password, name) => {
  return api.post("/auth/signup", { email, password, name });
};
