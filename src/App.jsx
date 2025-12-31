import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SummaryPage from "./pages/SummaryPage";
import ContentDetailPage from "./pages/ContentDetailPage";
import BookmarkPage from "./pages/BookMarkPage";
import GraphPage from "./pages/GraphPage";
import MainPage from "./pages/MainPage";

import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 모든 페이지 MainLayout 아래 */}
        <Route element={<MainLayout />}>
          <Route path="/mainpage" element={<MainPage />} />

          {/* 로그인/회원가입 */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* 인증필요 */}
          <Route
            path="/summary"
            element={<ProtectedRoute><SummaryPage /></ProtectedRoute>}
          />
          <Route
            path="/bookmark"
            element={<ProtectedRoute><BookmarkPage /></ProtectedRoute>}
          />
          <Route
            path="/graph"
            element={<ProtectedRoute><GraphPage /></ProtectedRoute>}
          />
          <Route
            path="/content/:id"
            element={<ProtectedRoute><ContentDetailPage /></ProtectedRoute>}
          />
        </Route>

        {/* Redirect */}
        <Route path="/" element={<Navigate to="/mainpage" replace />} />
        <Route path="*" element={<Navigate to="/mainpage" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
