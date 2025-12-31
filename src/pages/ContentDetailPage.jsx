import { useState, useEffect, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";
import api from "../api/api";

export default function GraphPage() {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [mode, setMode] = useState("user");
  const [hoverNode, setHoverNode] = useState(null);
  const [hoverLink, setHoverLink] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [search, setSearch] = useState("");

  const graphRef = useRef(null);

  const categoryColors = {
    user: "#4C8DFF",
    ai: "#00F29A",
    tag: "#B37CFF",
    keyword: "#FF9F1C",
    default: "#7FC8FF",
  };

  const getNodeColor = (node) =>
    categoryColors[node.category] || categoryColors.default;

  useEffect(() => {
    const loadGraph = async () => {
      try {
        const url = mode === "user" ? "/graph/user" : "/graph/ai";
        const res = await api.get(url);
        setGraphData(res.data);
      } catch (err) {
        console.error("그래프 로딩 실패", err);
      }
    };

    loadGraph();
  }, [mode]);

  // 검색 → 노드 포커스 이동
  const focusOnSearch = () => {
    const node = graphData.nodes.find(
      (n) => n.id.toLowerCase() === search.toLowerCase()
    );
    if (node && graphRef.current) {
      graphRef.current.centerAt(node.x, node.y, 1000);
      graphRef.current.zoom(2, 1000);
    }
  };

  return (
    <div style={{ width: "100%", height: "100vh", background: "#0d1117", color: "white" }}>

      {/* 🔎 상단 고정 메뉴바 */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          padding: 14,
          display: "flex",
          gap: 10,
          background: "#0d1117",
          zIndex: 10,
          borderBottom: "1px solid #222",
        }}
      >
        <button
          onClick={() => setMode("user")}
          style={{
            padding: "8px 14px",
            background: mode === "user" ? "#2563eb" : "#1f2937",
            color: "white",
            borderRadius: 8,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          User Graph
        </button>

        <button
          onClick={() => setMode("ai")}
          style={{
            padding: "8px 14px",
            background: mode === "ai" ? "#2563eb" : "#1f2937",
            color: "white",
            borderRadius: 8,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          AI Graph
        </button>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="노드 검색..."
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: "1px solid #333",
            background: "#1e2530",
            color: "white",
          }}
        />

        <button
          onClick={focusOnSearch}
          style={{
            padding: "8px 14px",
            background: "#3b82f6",
            borderRadius: 8,
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
        >
          검색
        </button>
      </div>

      {/* ---------------- ForceGraph2D ---------------- */}
      <ForceGraph2D
        ref={graphRef}
        graphData={graphData}
        backgroundColor="#0d1117"
        
        // 전체 레이아웃에서 사이드바 제외한 영역 계산
        width={window.innerWidth - (selectedNode ? 320 : 0)}
        height={window.innerHeight - 60} 

        style={{
          position: "absolute",
          top: 60, // 상단 메뉴바 높이
          left: 0,
        }}
        
        nodeLabel={(node) => node.id}
        enableZoomInteraction={true}
        enablePanInteraction={true}

        onNodeHover={setHoverNode}
        onLinkHover={setHoverLink}

        onNodeClick={(node) => {
          setSelectedNode(node);
          graphRef.current.centerAt(node.x, node.y, 800);
          graphRef.current.zoom(2, 800);
        }}

        forceEngine="d3"
        d3VelocityDecay={0.25}
        d3AlphaDecay={0.02}
        cooldownTicks={200}

        linkColor={(link) =>
          hoverLink === link ? "#ffffff" : "rgba(120,180,255,0.35)"
        }
        linkWidth={(link) => (hoverLink === link ? 3 : 1.2)}

        // 🔥 개선된 Node Text (가독성 강화)
        nodeCanvasObject={(node, ctx, globalScale) => {
          const radius = (node.size || 6) / globalScale;
          const color = getNodeColor(node);

          // Hover glow
          if (hoverNode === node) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, radius * 2.2, 0, 2 * Math.PI);
            ctx.fillStyle = "rgba(255,255,255,0.15)";
            ctx.fill();
          }

          // Node circle
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
          ctx.fillStyle = color;
          ctx.fill();

          // Bigger text
          const baseSize = 14;
          const textSize = Math.max(baseSize / globalScale, 6);
          ctx.font = `${textSize}px Sans-Serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#e8f0ff";
          ctx.fillText(node.id, node.x, node.y + radius + 10);
        }}
      />

      {/* ---------- 오른쪽 상세 정보 패널 ---------- */}
      {selectedNode && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: 320,
            height: "100vh",
            background: "#11151d",
            borderLeft: "1px solid #333",
            padding: 20,
            color: "white",
            zIndex: 20,
          }}
        >
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>{selectedNode.id}</h2>
          <p style={{ opacity: 0.7 }}>
            category: <b>{selectedNode.category}</b>
          </p>

          <button
            onClick={() => setSelectedNode(null)}
            style={{
              marginTop: 20,
              padding: "10px 0",
              width: "100%",
              background: "#2563eb",
              borderRadius: 8,
              border: "none",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            닫기
          </button>
        </div>
      )}
    </div>
  );
}
