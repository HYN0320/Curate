// src/pages/GraphPage.jsx
import React, { useState, useEffect, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";
import api from "../api/api";

export default function GraphPage() {
  const SIDEBAR = 133;
  const TOP_BAR = 60;

  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [hoverNode, setHoverNode] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [search, setSearch] = useState("");

  const graphRef = useRef(null);
  const heroRef = useRef(null);
  const RIGHT = selectedNode ? 330 : 0;

  // 화면 크기 계산
  const [width, setWidth] = useState(window.innerWidth - SIDEBAR - RIGHT);
  const [height, setHeight] = useState(window.innerHeight - TOP_BAR - 70);

  /* 색상 */
  const COLORS = {
    KEYWORD: "#00F29A",
    CARD: "#B37CFF",
  };

  const getColor = (node) =>
    node.category === 1 ? COLORS.KEYWORD : COLORS.CARD;

  /* ============================================================
     1) 그래프 데이터 로딩
  ============================================================ */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/graph/all");

        const safeNodes = (res.data?.nodes || []).map((node) => ({
          ...node,
          id: node.id,
          x: typeof node.x === "number" ? node.x : (Math.random() - 0.5) * 500,
          y: typeof node.y === "number" ? node.y : (Math.random() - 0.5) * 500,
        }));

        setGraphData({
          nodes: safeNodes,
          links: res.data?.links || [],
        });
      } catch (e) {
        console.error("Graph load failed", e);
        setGraphData({ nodes: [], links: [] });
      }
    };

    load();
  }, []);

  /* ============================================================
     2) zoomToFit
  ============================================================ */
  useEffect(() => {
    if (graphRef.current && graphData.nodes.length > 0) {
      setTimeout(() => {
        graphRef.current.zoomToFit(600, 300);
      }, 150);
    }
  }, [graphData]);

  /* ============================================================
     3) resize
  ============================================================ */
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth - SIDEBAR - (selectedNode ? RIGHT : 0));
      setHeight(window.innerHeight - TOP_BAR - 70);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [selectedNode]);

  /* ============================================================
     4) 검색 기능
  ============================================================ */
  const focusSearch = () => {
    const node = graphData.nodes.find(
      (n) => n.id.toLowerCase() === search.trim().toLowerCase()
    );

    if (node && graphRef.current) {
      graphRef.current.centerAt(node.x, node.y, 800);
      graphRef.current.zoom(3, 800);
    }
  };

  // 별 애니메이션 (메인 페이지와 동일)
  useEffect(() => {
    const canvas = document.getElementById("bg-stars-graph");
    if (!canvas || !heroRef.current) return;
    const ctx = canvas.getContext("2d");
    const section = heroRef.current;

    const resizeCanvas = () => {
      canvas.width = section.offsetWidth;
      canvas.height = section.offsetHeight;
    };
    resizeCanvas();

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4,
      speed: Math.random() * 0.3 + 0.1,
    }));

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((star) => {
        star.y += star.speed;
        if (star.y > canvas.height) star.y = 0;
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    window.addEventListener("resize", resizeCanvas);
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={heroRef}
      style={{
        position: "relative",
        background: "#000",
        width: "100vw",
        height: `calc(100vh - ${TOP_BAR}px - 50px)`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 별 캔버스 */}
      <canvas
        id="bg-stars-graph"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      />

      {/* 보라 그라데이션 블러 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 50% 50%, rgba(120,70,255,0.35) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(180px)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* 컨텐츠 */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {/* 상단바 아래 검색창 영역 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "12px 24px",
            marginTop: "20px",
            marginLeft: "30px",
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Knowledge Graph
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && focusSearch()}
            placeholder="노드 검색"
            style={{
              width: 240,
              padding: "12px 16px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(139,92,246,0.3)",
              borderRadius: "50px",
              color: "#fff",
              fontSize: 14,
              backdropFilter: "blur(12px)",
              outline: "none",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#8b5cf6")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(139,92,246,0.3)")}
          />
        </div>

        {/* 그래프 영역 */}
        <ForceGraph2D
          ref={graphRef}
          graphData={graphData}
          width={width}
          height={height}
          backgroundColor="transparent"
          nodeRelSize={6}
          cooldownTicks={15}
          onNodeHover={(node) => setHoverNode(node)}
          onNodeClick={(node) => setSelectedNode(node)}
          linkDirectionalParticles={1}
          linkDirectionalParticleWidth={1}
          d3Force={(f) => {
            f.chargeStrength(-300);
            f.linkDistance((link) =>
              link.source.category === 2 ? 90 : 70
            );
          }}
          linkWidth={(link) => {
            const src =
              typeof link.source === "string" ? link.source : link.source.id;
            const dst =
              typeof link.target === "string" ? link.target : link.target.id;
            return hoverNode && (src === hoverNode.id || dst === hoverNode.id)
              ? 3
              : 1;
          }}
          linkColor={(link) => {
            const src =
              typeof link.source === "string" ? link.source : link.source.id;
            const dst =
              typeof link.target === "string" ? link.target : link.target.id;
            return hoverNode && (src === hoverNode.id || dst === hoverNode.id)
              ? "#8b5cf6"
              : "rgba(139,92,246,0.3)";
          }}
          nodeCanvasObject={(node, ctx, globalScale) => {
            const isHover = hoverNode?.id === node.id;
            const isSelected = selectedNode?.id === node.id;

            const radius =
              node.category === 1
                ? node.size / globalScale
                : 14 / globalScale;

            ctx.beginPath();
            ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
            ctx.fillStyle = getColor(node);
            ctx.fill();

            const label =
              node.category === 1
                ? node.id
                : node.title
                ? node.title.length > 18
                  ? node.title.slice(0, 18) + "..."
                  : node.title
                : "Card";

            if (globalScale > 1.2 || isHover || isSelected) {
              ctx.font = `${isSelected ? "bold " : ""}${14 / globalScale}px system-ui`;
              ctx.textAlign = "center";
              ctx.textBaseline = "top";
              ctx.fillStyle = "#f0f6fc";
              ctx.fillText(label, node.x, node.y + radius + 6);
            }
          }}
        />

        {/* 오른쪽 패널 */}
        {selectedNode && (
          <RightPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            topBarHeight={TOP_BAR} // ← props 전달
          />
        )}
      </div>
    </div>
  );
}

/* ============================================================
   RIGHT PANEL
============================================================ */
function RightPanel({ node, onClose, topBarHeight }) {
  const isKeyword = node.category === 1;

  return (
    <div
      style={{
        position: "fixed",
        right: 0,
        top: topBarHeight, // ← props 사용
        bottom: 0,
        width: 330,
        background: "rgba(255,255,255,0.03)",
        borderLeft: "1px solid rgba(139,92,246,0.15)",
        padding: "32px 32px 80px 32px",
        overflowY: "auto",
        zIndex: 200,
        backdropFilter: "blur(20px)",
        boxShadow: "-20px 0 40px rgba(0,0,0,0.3)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ flex: 1 }}>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 800,
            marginBottom: "16px",
            background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {isKeyword ? `Keyword: ${node.id}` : node.title || "Card"}
        </h2>

        <p style={{ opacity: 0.7, fontSize: "14px", marginBottom: "24px" }}>
          Category: {isKeyword ? "Keyword" : "Card"}
        </p>

        {isKeyword ? (
          <>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 700,
                marginBottom: "16px",
                color: "#fff",
              }}
            >
              관련 Summary
            </h3>
            <RelatedSummary keyword={node.id} />
          </>
        ) : (
          <>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 700,
                marginBottom: "16px",
                color: "#fff",
              }}
            >
              요약
            </h3>
            <CardSummary summary={node.summary} />
          </>
        )}
      </div>

      <button
        onClick={onClose}
        style={{
          marginTop: "24px",
          width: "100%",
          padding: "14px",
          background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
          color: "#fff",
          border: "none",
          borderRadius: "50px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 10px 30px rgba(139,92,246,0.3)",
          transition: "all 0.3s ease",
          position: "sticky",
          bottom: 20,
          zIndex: 10,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        닫기
      </button>
    </div>
  );
}

/* ============================================================
   Keyword → 관련 카드 목록
============================================================ */
function RelatedSummary({ keyword }) {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await api.get(
        `/graph/detail?keyword=${encodeURIComponent(keyword)}`
      );
      setCards(res.data || []);
    };
    load();
  }, [keyword]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {cards.length === 0 && (
        <p style={{ opacity: 0.6, fontSize: "14px" }}>관련 카드 없음</p>
      )}

      {cards.map((c) => (
        <div
          key={c.cardId || c.id}
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "16px",
            borderRadius: "16px",
            border: "1px solid rgba(139,92,246,0.2)",
            backdropFilter: "blur(12px)",
          }}
        >
          <h4
            style={{
              fontSize: "16px",
              fontWeight: 700,
              marginBottom: "8px",
              color: "#fff",
            }}
          >
            {c.title}
          </h4>
          <CardSummary summary={c.summary} />
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   카드 요약 더보기/접기
============================================================ */
function CardSummary({ summary }) {
  const [expanded, setExpanded] = useState(false);

  if (!summary) {
    return <p style={{ opacity: 0.6, fontSize: "14px" }}>요약 없음</p>;
  }

  const isLong = summary.length > 200;
  const displayed = expanded ? summary : summary.slice(0, 200) + (isLong ? "..." : "");

  return (
    <div>
      <p
        style={{
          opacity: 0.85,
          whiteSpace: "pre-wrap",
          lineHeight: "1.6",
          fontSize: "14px",
          color: "#ddd",
        }}
      >
        {displayed}
      </p>

      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            marginTop: "8px",
            background: "none",
            border: "none",
            color: "#8b5cf6",
            cursor: "pointer",
            padding: 0,
            fontSize: "13px",
            fontWeight: 600,
          }}
        >
          {expanded ? "접기" : "더보기"} →
        </button>
      )}
    </div>
  );
}