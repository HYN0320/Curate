import { Outlet } from "react-router-dom";
import TopBar from "./Tobar";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#000",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* Header 공간 */}
      <TopBar />

      {/* Main Content 영역 (스크롤 담당) */}
      <main
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          padding: "0",
        }}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
