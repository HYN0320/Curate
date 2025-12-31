import React, { useState, useEffect } from "react";
import api from "../../api/api";

export default function TagEditor({ cardId, onUpdate }) {
  const [tags, setTags] = useState([]);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // 태그 불러오기
  useEffect(() => {
    api.get(`/tag/card/${cardId}`).then((res) => {
      setTags(res.data);
      onUpdate && onUpdate(res.data);
    });
  }, [cardId]);

  // 자동완성
  useEffect(() => {
    const keyword = input.trim();
    if (!keyword) {
      setSuggestions([]);
      return;
    }

    api.get(`/tag/search?keyword=${keyword}`).then((res) => {
      setSuggestions(res.data.filter((s) => !tags.includes(s)));
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input, tags]);

  // 태그 추가
  const addTag = () => {
    const name = input.trim();
    if (!name) return;

  api
      .post(`/tag/add/${cardId}`, { tag: name }, {
      headers: { "Content-Type": "application/json" },
      })

      .then((res) => {
        setTags(res.data);
        onUpdate && onUpdate(res.data);
        setInput("");
        setSuggestions([]);
      });
  };

  // 태그 삭제
  const removeTag = (name) => {
    api
      .delete(`/tag/remove/${cardId}?name=${encodeURIComponent(name)}`)
      .then((res) => {
        setTags(res.data);
        onUpdate && onUpdate(res.data);
      });
  };

  return (
    <div style={{ color: "white" }}>
      {/* 현재 태그 리스트 */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {tags.map((t, i) => (
          <div
            key={i}
            onClick={() => removeTag(t)}
            style={{
              background: "#4f46e5",
              padding: "4px 10px",
              borderRadius: 10,
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            {t} ✕
          </div>
        ))}
      </div>

      {/* 입력 + 버튼 */}
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="태그 추가..."
          style={{
            flex: 1,
            padding: "8px 10px",
            background: "#2a2d35",
            border: "1px solid #444",
            borderRadius: 8,
            color: "white",
          }}
        />
        <button
          onClick={addTag}
          style={{
            padding: "8px 14px",
            background: "#4f46e5",
            borderRadius: 8,
            border: "none",
            color: "white",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          추가
        </button>
      </div>

      {/* 자동완성 리스트 */}
      {suggestions.length > 0 && (
        <div
          style={{
            background: "#222",
            border: "1px solid #333",
            borderRadius: 8,
            padding: 6,
            marginTop: 8,
          }}
        >
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => {
                setInput(s);
                addTag(s);
              }}
              style={{
                padding: "6px 4px",
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
