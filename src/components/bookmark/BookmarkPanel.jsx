import { useEffect, useState } from "react";
import { getBookmarkList } from "../../api/bookmark";

function BookmarkPanel({ open, onSelect }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    getBookmarkList().then(setList);
  }, []);

  return (
    <div style={{
      position: "fixed",
      left: open ? "133px" : "-280px",
      top: 0,
      width: "240px",
      height: "100vh",
      background: "#0f1115",
      borderRight: "1px solid rgba(255,255,255,0.05)",
      padding: "20px 16px",
      color: "#fff",
      transition: "left .25s ease",
      overflowY: "auto"
    }}>
      <h3 style={{ opacity: .7 }}>Bookmark</h3>

      {list.map((b) => (
        <div
          key={b.bookmarkId}
          onClick={() => onSelect(b.card.cardId)}
          style={{
            background: "#15181e",
            padding: "10px",
            marginBottom: 8,
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          <div style={{ fontSize: 14 }}>{b.card.title}</div>
        </div>
      ))}
    </div>
  );
}

export default BookmarkPanel;
