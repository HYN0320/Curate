import { useEffect, useState } from "react";
import { getContentList } from "../api/content";
import { Link } from "react-router-dom";

function LibraryPage() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getContentList();
      setList(data);
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px", color: "#fff" }}>
      <h1>📚 저장된 요약</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {list.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#fff",
              backdropFilter: "blur(6px)",
            }}
          >
            <h3>{item.title}</h3>
            <p style={{ color: "#ddd" }}>{item.summary.slice(0, 90)}...</p>

            <p style={{ fontSize: "12px", marginTop: "8px" }}>
              타입: {item.type}
            </p>

            <Link to={`/content/${item.id}`}>
              <button style={{ marginTop: "12px" }}>자세히 보기</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LibraryPage;
