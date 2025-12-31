import { NavLink, useNavigate } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const menu = [
    { name: "Home", path: "/mainpage" },
    { name: "Chat", path: "/summary" },
    { name: "Graph", path: "/graph" },
    { name: "Bookmark", path: "/bookmark" },
  
  ];

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "28px 90px",
        position: "sticky",
        top: 0,
        backdropFilter: "blur(12px)",
        zIndex: 200,
      }}
    >
      {/* ==================== LOGO ==================== */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          cursor: "pointer",
        }}
        onClick={() => navigate("/mainpage")}
      >
        {/* 네온 큐브 */}
        <div
          className="curate-cube"
          style={{
            width: 28,
            height: 28,
            filter: "drop-shadow(0 0 10px rgba(99,102,241,0.6))",
          }}
        >
          <div className="cube">
            <div className="face front">C</div>
            <div className="face back">U</div>
            <div className="face right">R</div>
            <div className="face left">A</div>
            <div className="face top">T</div>
            <div className="face bottom">E</div>
          </div>
        </div>
      </div>

      {/* ==================== MENU ==================== */}
      <nav
        style={{
          display: "flex",
          gap: "40px",
          fontSize: "15px",
          opacity: 0.9,
        }}
      >
        {menu.map((m) => (
          <NavLink
            key={m.path}
            to={m.path}
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#b76bff" : "#fff",
              fontWeight: isActive ? 700 : 400,
              transition: "0.25s",
            })}
          >
            {m.name}
          </NavLink>
        ))}
      </nav>

      {/* ==================== CTA ==================== */}
   <button
  onClick={() => {
    if (isLoggedIn) {
      localStorage.removeItem("token");
      navigate("/login");
    } else {
      navigate("/login");
    }
  }}
  style={{
    padding: "8px 22px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.25s",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(255,255,255,0.2)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "rgba(255,255,255,0.12)";
  }}
>
  {isLoggedIn ? "Logout" : "Login"}
</button>


      {/* ==================== CUBE CSS ==================== */}
      <style>{`
        .curate-cube {
          perspective: 800px;
        }
        .cube {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          animation: spin 6s infinite linear;
        }
        .face {
          position: absolute;
          width: 100%;
          height: 100%;
          background: rgba(99,102,241,0.1);
          border: 1.5px solid #6366f1;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          backface-visibility: hidden;
          font-size: 10px;
          font-weight: 700;
          color: #c3d6ff;
          text-shadow: 0 0 6px #6366f1;
        }
        .front  { transform: translateZ(14px); }
        .back   { transform: rotateY(180deg) translateZ(14px); }
        .right  { transform: rotateY(90deg) translateZ(14px); }
        .left   { transform: rotateY(-90deg) translateZ(14px); }
        .top    { transform: rotateX(90deg) translateZ(14px); }
        .bottom { transform: rotateX(-90deg) translateZ(14px); }

        @keyframes spin {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to   { transform: rotateX(360deg) rotateY(360deg); }
        }
      `}</style>
    </header>
  );
}
