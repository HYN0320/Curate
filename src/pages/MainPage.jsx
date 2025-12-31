// src/pages/MainPage.jsx
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function MainPage() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");
  const heroRef = useRef(null);
  const [nodeCount, setNodeCount] = useState(521);
  const [logs, setLogs] = useState([
  { text: `"2025 AI Trends Report"`, time: "3초 전" },
  ]);

  const handleExplore = () => {
    if (isLoggedIn) navigate("/summary");
    else navigate("/login");
  };

  // 별 애니메이션 (Hero 섹션 높이에만)
  useEffect(() => {
    const canvas = document.getElementById("bg-stars");
    if (!canvas || !heroRef.current) return;
    const ctx = canvas.getContext("2d");
    const section = heroRef.current;

    const resizeCanvas = () => {
      canvas.width = section.offsetWidth;
      canvas.height = section.offsetHeight;
    };
    resizeCanvas();

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6,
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
useEffect(() => {
    const interval = setInterval(() => {
    setNodeCount(c => c + Math.floor(Math.random() * 4) + 1);
    }, 1500);
    return () => clearInterval(interval);
 }, []);

 const randomLogs = [
    `"Tech Insight Weekly"`,
    `"LLM Compression Paper"`,
    `"New Market Analysis"`,
    `"AI Safety Report"`,
    `"Semantic Graph Update"`,
];

useEffect(() => {
const interval = setInterval(() => {
   const item = randomLogs[Math.floor(Math.random() * randomLogs.length)];
     setLogs(prev => [
       { text: item, time: "방금 전" },
       ...prev.slice(0, 4)
     ]);
   }, 3000);
   return () => clearInterval(interval);
}, []);


  const logos = [
    "/icon/1.png",
    "/icon/2.png",
    "/icon/3.png",
    "/icon/4.png",
    "/icon/5.png",
    "/icon/1.png",
    "/icon/2.png",
    "/icon/3.png",
    "/icon/4.png",
    "/icon/5.png",

   
  ];

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh" }}>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          minHeight: "65vh",
          padding: "140px 20px 0px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        {/* 별 캔버스 */}
        <canvas
          id="bg-stars"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
          }}
        />

        {/* 보라색 그라데이션 배경 (::before 대신 inline) */}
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
        <div style={{ position: "relative", zIndex: 2, maxWidth: "800px", width: "100%" }}>
            <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 20px",
              borderRadius: "50px",
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(139, 92, 246,0.5)",
              fontSize: "14px",
              fontWeight: 500,
              marginBottom: "32px",
              backdropFilter: "blur(12px)",
            }}
          >
            <span style={{ width: "8px", height: "8px", background: "#8b5cf6", borderRadius: "50%" }}></span>
            2025 • AI Content Intelligence
          </div>

          <h1
            style={{
              fontSize: "55px",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            AI-Powered Content Curation
            <br />
            & Summary Platform.
          </h1>

          <p
            style={{
              fontSize: "20px",
              opacity: 0.8,
              marginBottom: "48px",
              lineHeight: 1.6,
            }}
          >
            Discover the information that matters — instantly.
            <br />
            AI analyzes, organizes and summarizes content for you.
            <br />
            Stay ahead with faster insights and smarter decisions.
          </p>

          <button
            onClick={handleExplore}
            style={{
              padding: "16px 36px",
              borderRadius: "50px",
              background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
              border: "none",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            Connect With Us
          </button>
        </div>

        {/* 로고 슬라이더 (아래에 자연스럽게) */}
        <div style={{ marginTop: "140px", width: "55%", overflow: "hidden", zIndex: 2 }}>
          <div
            style={{
              display: "inline-flex",
              animation: "scroll 25s linear infinite",
              whiteSpace: "nowrap",
              padding: "20px 0",
            }}
          >
            {[...logos, ...logos].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="partner"
                style={{
                  height: "50px",
                  margin: "0 30px",
                  filter: "grayscale(100%) opacity(0.6)",
                  transition: "all 0.3s ease",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = "grayscale(0%) opacity(1)";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = "grayscale(100%) opacity(0.6)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />
            ))}
          </div>
        </div>
      </section>

{/* NUBIEN 스타일 카드 섹션 - 우리 프로젝트 버전 */}
<section style={{ background: "#000", padding: "160px 40px" }}>
  <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
    {/* 섹션 제목 */}
    <div style={{ textAlign: "center", marginBottom: "100px" }}>
      <h2
        style={{
          fontSize: "56px",
          fontWeight: 800,
          marginBottom: "20px",
          background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        핵심 기능
      </h2>
      <p style={{ fontSize: "20px", opacity: 0.7 }}>
        AI로 콘텐츠를 재정의하다
      </p>
    </div>

    {/* 3개 카드 */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "50px" }}>
      {/* A 카드: 검색 애니메이션 (호버 제거, 타이핑 느리게) */}
      <div
        style={{
          borderRadius: "32px",
          padding: "60px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(59,130,246,0.05))",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(20px)",
          boxShadow: "1px 1ppx 10px rgba(0, 0, 0, 0.4)",
        }}
      >
        <div
          style={{
            borderRadius: "50%",
            margin: "0 auto 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 16px 32px rgba(139, 92, 246, 0.4)",
            animation: "pulse 2s infinite",
          }}
        >
          <img
            src="/icon/flash.png"
            alt="초고속 요약"
            style={{ width: "60px", height: "60px", objectFit: "contain" }}
          />
        </div>
      
        <h3 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "16px", color: "#fff" }}>
          실시간 큐레이션
        </h3>
        <p style={{ fontSize: "17px", opacity: 0.85, lineHeight: 1.7, marginBottom: "40px", color: "#ddd" }}>
          수십만 개의 콘텐츠를 실시간 분석해 당신에게 필요한 1%만 선별
        </p>

        {/* 검색 애니메이션 (타이핑 느리게: 6s) */}
        <div style={{ position: "relative", width: "88%", maxWidth: "320px" }}>
          <input
            type="text"
            value=""
            readOnly
            style={{
              width: "100%",
              padding: "16px 20px",
              borderRadius: "50px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(12px)",
              color: "#fff",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <div
            className="typing-text"
            style={{
              position: "absolute",
              top: "50%",
              left: "30px",
              transform: "translateY(-50%)",
              color: "#fff",
              fontSize: "16px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              width: "0",
              animation: "typing 6s steps(40) infinite, blink 0.7s infinite",
            }}
          >
            AI 요약, 트렌드 KEYWORD 출력..
          </div>
          <span
            className="cursor"
            style={{
              position: "absolute",
              top: "50%",
              right: "20px",
              transform: "translateY(-50%)",
              width: "2px",
              height: "20px",
              background: "#8b5cf6",
              animation: "blink 0.7s infinite",
            }}
          />
        </div>
      </div>

      {/* B 카드: 연결선 + 빛 흐름 (호버 제거) */}
      <div
        style={{
          borderRadius: "32px",
          padding: "60px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(59,130,246,0.05))",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
        }}
      >
          <div
          style={{
            borderRadius: "50%",
            margin: "0 auto 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 16px 32px rgba(139, 92, 246, 0.4)",
            animation: "pulse 2s infinite",
          }}
        >
          <img
            src="/icon/flash.png"
            alt="초고속 요약"
            style={{ width: "60px", height: "60px", objectFit: "contain" }}
          />
        </div>
   
        <h3 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "16px", color: "#fff" }}>
          초고속 요약
        </h3>
        <p style={{ fontSize: "17px", opacity: 0.85, lineHeight: 1.7, marginBottom: "40px", color: "#ddd" }}>
          10분 분량의 텍스트,URL,PDF 10초 만에 핵심만 추출
        </p>

        {/* 연결선 + 빛 흐름 */}
        <div style={{ position: "relative", height: "200px", marginTop: "40px" }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "20px",
              zIndex: 2,
            }}
          >
            {["AI", "DB", "LLM", "A/S", "O/P"].map((tech, j) => (
              <div
                key={j}
                style={{
                  width: "50px",
                  height: "50px",
                  background: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  color: "#ccc",
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "70px",
              height: "70px",
              background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
              color: "#fff",
              zIndex: 2,
            }}
          >
            Speed
          </div>

          <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }} viewBox="0 0 400 200">
            {[0, 1, 2, 3, 4].map((j) => (
              <path
                key={j}
                d={`M ${80 + j * 60} 50 Q ${200} 100 ${200} 150`}
                stroke="rgba(139, 92, 246, 0.3)"
                strokeWidth="2"
                fill="none"
              />
            ))}
            {[0, 1, 2, 3, 4].map((j) => (
              <circle
                key={`light-${j}`}
                r="6"
                fill="#8b5cf6"
                opacity="0.8"
                style={{
                  animation: `flow${j} 2s ease-in-out infinite`,
                  animationDelay: `${j * 0.2}s`,
                }}
              >
                <animateMotion dur="2s" repeatCount="indefinite" path={`M ${80 + j * 60} 50 Q ${200} 100 ${200} 150`} />
              </circle>
            ))}
          </svg>
        </div>
      </div>

      {/* C 카드: 키워드 4줄, 줄당 3개, 좌우 슬라이드 (호버 제거) */}
      <div
        style={{
          borderRadius: "32px",
          padding: "60px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(59,130,246,0.05))",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
        }}
      >
          <div
          style={{
            borderRadius: "50%",
            margin: "0 auto 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 16px 32px rgba(139, 92, 246, 0.4)",
            animation: "pulse 2s infinite",
          }}
        >
          <img
            src="/icon/flash.png"
            alt="초고속 요약"
            style={{ width: "60px", height: "60px", objectFit: "contain" }}
          />
        </div>
     

        <h3 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "16px", color: "#fff" }}>
          지능형 개인화
        </h3>
        <p style={{ fontSize: "17px", opacity: 0.85, lineHeight: 1.7, marginBottom: "40px", color: "#ddd" }}>
          관심사, 직무, 학습 패턴에 따라 맞춤형 콘텐츠 피드 제공
        </p>

        {/* 4줄, 줄당 3개 키워드 */}
        <div style={{ overflow: "hidden", width: "100%" }}>
          {[
            ["AI 요약", "실시간 뉴스", "기술 트렌드"],
            ["보고서 분석", "영상 요약", "시장 인사이트"],
            ["학술 논문", "비즈니스 리포트", "트렌드 예측"],
            ["개인화 피드", "맞춤 추천", "사용자 행동"],
          ].map((row, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                marginBottom: "16px",
                animation: `slideRow${i} 12s linear infinite`,
              }}
            >
              {[...row, ...row].map((keyword, j) => (
                <span
                  key={j}
                  style={{
                    padding: "8px 18px",
                    background: "rgba(139, 92, 246, 0.2)",
                    borderRadius: "50px",
                    color: "#fff",
                    fontSize: "15px",
                    fontWeight: 500,
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(139, 92, 246, 0.3)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {keyword}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>

  {/* 애니메이션 키프레임 */}
  <style jsx global>{`
    @keyframes typing {
      0%, 100% { width: 0; }
      50%, 90% { width: 100%; }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    @keyframes flow0, @keyframes flow1, @keyframes flow2, @keyframes flow3, @keyframes flow4 {
      0%, 100% { offset-distance: 0%; }
      50% { offset-distance: 100%; }
    }
    @keyframes slideRow0 {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes slideRow1 {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes slideRow2 {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes slideRow3 {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
  `}</style>
</section>

<section style={{ padding: "20px 20px 60px", background: "#000" }}>
  <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
    <h2 style={{ 
      textAlign: "center", 
      fontSize: "38px", 
      fontWeight: 800, 
      marginBottom: "20px",
      background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}>
      4단계 AI 요약 프로세스
    </h2>
    <p style={{ textAlign: "center", fontSize: "17px", opacity: 0.7, marginBottom: "60px", lineHeight: 1.6 }}>
      입력부터 인사이트까지, 30초 만에 완료
    </p>

    <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "40px" }}>
      {[
        { 
          step: "1", 
          title: "스마트 분석", 
          desc: "URL, PDF, 영상 등 자동 파싱",
          subItems: ["구조 분석", "핵심 탐지", "반복 패턴"],
          visual: "scanning"
        },
        { 
          step: "2", 
          title: "AI 요약", 
          desc: "맞춤형 핵심 추출 + 키워드 생성",
          code: `// 요약 엔진
engine.openAI(content)
→ "핵심: AI 트렌드 2025"`,
          visual: "code"
        },
        { 
          step: "3", 
          title: "실시간 AI 엔진", 
          desc: "OpenAI + Engine",
          subItems: ["OPEN AI","비동기 처리", "99.9% 가동"],
          visual: "integration"
        },
        { 
          step: "4", 
          title: "지속 최적화", 
          desc: "사용 패턴 분석 → 정확도 +20%",
          subItems: ["효율 +20%", "자동 업데이트"],
          visual: "optimization"
        },
      ].map((item, i) => (
        <div 
          key={i} 
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            padding: "28px",
            background: "rgba(139,92,246,0.06)",
            borderRadius: "20px",
            border: "1px solid rgba(139,92,246,0.25)",
            transition: "all 0.3s ease",
            ...(i % 2 === 0 ? { flexDirection: "row" } : { flexDirection: "row-reverse" }),
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 12px 24px rgba(139,92,246,0.)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {/* 단계 번호 */}
          <div style={{
            width: "60px", height: "60px", 
            background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px", color: "#fff", fontWeight: "bold",
            flexShrink: 0,
            animation: "pulse 2s infinite",
          }}>
            {item.step}
          </div>

          {/* 텍스트 */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px", color: "#fff" }}>
              {item.title}
            </h3>
            <p style={{ fontSize: "15px", opacity: 0.8, lineHeight: 1.5, marginBottom: "12px" }}>
              {item.desc}
            </p>
            
            {item.subItems && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
                {item.subItems.map((sub, j) => (
                  <span key={j} style={{
                    fontSize: "12px",
                    padding: "4px 10px",
                    background: "rgba(139,92,246,0.15)",
                    borderRadius: "12px",
                    color: "#ccc",
                    border: "1px solid rgba(139,92,246,0.2)",
                  }}>
                    {sub}
                  </span>
                ))}
              </div>
            )}

            {item.code && (
              <div style={{
                background: "rgba(0,0,0,0.3)",
                borderRadius: "8px",
                padding: "10px 12px",
                marginTop: "12px",
                fontFamily: "monospace",
                fontSize: "12px",
                color: "#8b5cf6",
                overflow: "hidden",
                whiteSpace: "pre",
              }}
              className="code-block"
              >
                {item.code}
              </div>
            )}
          </div>

          {/* 시각적 애니메이션 (작게) */}
          <div style={{ width: "140px", height: "110px", flexShrink: 0, position: "relative", overflow: "hidden" }}>
            {item.visual === "scanning" && (
              <div style={{ 
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.25), transparent)",
                animation: "scanBeam 1.8s linear infinite",
              }} />
            )}
            {item.visual === "code" && (
              <div style={{ 
                fontFamily: "monospace", fontSize: "11px", color: "#8b5cf6",
                animation: "typewriter 3s steps(30) infinite",
                whiteSpace: "nowrap", overflow: "hidden",
                borderRight: "2px solid #8b5cf6",
              }}>
                AI 요약 중...
              </div>
            )}
            {item.visual === "integration" && (
              <svg width="140" height="110" viewBox="0 0 140 110">
                <circle cx="35" cy="55" r="14" fill="#8b5cf6" opacity="0.5" />
                <circle cx="105" cy="55" r="14" fill="#3b82f6" opacity="0.5" />
                <path d="M 49 55 Q 70 40 91 55" stroke="#8b5cf6" strokeWidth="1.5" fill="none"
                      style={{ animation: "flowLine 1.8s ease-in-out infinite" }} />
              </svg>
            )}
            {item.visual === "optimization" && (
              <div style={{ textAlign: "center", fontSize: "12px", color: "#8b5cf6", marginTop: "30px" }}>
                <div style={{ fontSize: "20px", marginBottom: "4px" }}>Up Arrow</div>
                <div style={{ animation: "metricFill 1.8s ease-in-out infinite" }}>+20%</div>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* 연결선 (더 가늘고 은은하게) */}
      <div style={{ 
        position: "absolute", left: "40px", top: "80px", 
        height: "calc(100% - 160px)", width: "1px", 
        background: "linear-gradient(to bottom, #8b5cf6, transparent)", 
        opacity: 0.2 
      }} />
    </div>
  </div>

  {/* 애니메이션 키프레임 (속도 조정) */}
  <style jsx global>{`
    @keyframes scanBeam {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    @keyframes typewriter {
      0%, 100% { width: 0; }
      50% { width: 100%; }
    }
    @keyframes flowLine {
      0% { stroke-dasharray: 0 100; }
      50% { stroke-dasharray: 100 0; }
      100% { stroke-dasharray: 0 100; }
    }
    @keyframes metricFill {
      0%, 100% { opacity: 0.6; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.15); }
    }
    .code-block {
      display: inline-block;
      animation: typewriter 3s steps(30) infinite;
      border-right: 2px solid #8b5cf6;
    }
  `}</style>
</section>
{/* 진짜로 미친 섹션 – "실시간 지식 그래프 데모" */}
<section style={{ padding: "180px 40px", background: "#000", position: "relative", overflow: "hidden" }}>
  <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
    <div style={{ textAlign: "center", marginBottom: "100px" }}>
      <h2 style={{
        fontSize: "64px",
        fontWeight: 900,
        background: "linear-gradient(90deg, #c084fc, #60a5fa)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}>
        실시간 지식 그래프
      </h2>
      <p style={{ fontSize: "22px", opacity: 0.8, marginTop: "20px" }}>
        지금 이 순간, 전 세계 콘텐츠가 연결되고 있습니다
      </p>
    </div>

    {/* 진짜 돌아가는 그래프 데모 */}
    <div style={{
      position: "relative",
      height: "700px",
      borderRadius: "32px",
      background: "linear-gradient(135deg, rgba(139,92,246,0.05), rgba(59,130,246,0.03))",
      border: "1px solid rgba(139,92,246,0.8)",
      backdropFilter: "blur(20px)",
      overflow: "hidden",
      boxShadow: "0 20px 80px rgba(0,0,0,0.3)",
    }}>
      {/* 실제로 움직이는 노드들 (랜덤 생성) */}
      {Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const radius = i % 3 === 0 ? 180 : i % 2 === 0 ? 280 : 380;
        const x = 50 + Math.cos(angle) * (radius / 10);
        const y = 50 + Math.sin(angle) * (radius / 10);
        
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${y}%`,
              left: `${x}%`,
              transform: "translate(-50%, -50%)",
              width: i % 5 === 0 ? "80px" : "60px",
              height: i % 5 === 0 ? "80px" : "60px",
              background: i % 5 === 0 
                ? "linear-gradient(135deg, #8b5cf6, #3b82f6)"
                : "rgba(139,92,246,0.2)",
              borderRadius: "50%",
              border: i % 5 === 0 ? "none" : "1px solid rgba(139,92,246,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: i % 5 === 0 ? "11px" : "9px",
              fontWeight: 600,
              boxShadow: i % 5 === 0 
                ? "0 0 60px rgba(139,92,246,0.8)" 
                : "0 8px 32px rgba(139,92,246,0.2)",
              animation: `pulse ${3 + i % 4}s infinite`,
              animationDelay: `${i * 0.1}s`,
            }}
          >
            {i % 7 === 0 && "AI"}
            {i % 7 === 1 && "PDF"}
            {i % 7 === 2 && "News"}
            {i % 7 === 3 && "Video"}
            {i % 7 === 4 && "Trend"}
            {i % 7 === 5 && "Paper"}
            {i % 7 === 6 && "Insight"}
          </div>
        );
      })}

      {/* 중앙에 실시간 카운터 */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center",
        zIndex: 10,
      }}>
        <div style={{
          fontSize: "80px",
          fontWeight: 900,
          background: "linear-gradient(90deg, #c084fc, #60a5fa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          animation: "count 3s infinite",
        }}>
         {nodeCount.toLocaleString()}
        </div>
        <div style={{ fontSize: "20px", color: "#aaa", marginTop: "10px" }}>
          연결된 지식 노드 (실시간)
        </div>
      </div>

      {/* 하단 실시간 로그 */}
      <div style={{
        position: "absolute",
        bottom: "30px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(0,0,0,0.5)",
        padding: "16px 40px",
        borderRadius: "50px",
        border: "1px solid rgba(139,92,246,0.3)",
        backdropFilter: "blur(12px)",
        fontFamily: "monospace",
        color: "#8b5cf6",
        fontSize: "14px",
      }}>
        <span style={{ color: "#ffffffff"}}>새로운 검색:</span>  {logs[0].text} 
      </div>
    </div>
  </div>

  <style jsx global>{`
    @keyframes pulse {
      0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
      50% { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
    }
    @keyframes count {
      0% { content: "1,847,392" }
      100% { content: "1,847,428" }
    }
  `}</style>
</section>
<section style={{ padding: "100px 20px", background: "linear-gradient(180deg, #000 0%, #0a001a 100%)" }}>
  <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
    <h2 style={{ 
      textAlign: "center", 
      fontSize: "38px", 
      fontWeight: 800, 
      marginBottom: "60px",
      background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}>
      자주 묻는 질문
    </h2>

    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {[
        {
          q: "AI 요약이 얼마나 정확한가요?",
          a: "DeepSeek OpenAI 기반으로 99% 이상의 정확도를 보장합니다. 복잡한 콘텐츠도 맥락을 잃지 않고 핵심만 추출하며, 사용자 피드백으로 지속 개선됩니다."
        },
        {
          q: "어떤 형식의 콘텐츠를 지원하나요?",
          a: "URL, PDF, 텍스트, 유튜브 영상, 이미지(OCR)까지 모두 지원합니다. 10분 분량도 10초 만에 처리 – 통합 없이 바로 업로드하세요."
        },
        {
          q: "무료로 사용할 수 있나요?",
          a: "네, 저희 사이트는 무료버전입니다."
        },
        {
          q: "데이터는 안전한가요?",
          a: "모든 데이터는 AES-256 암호화로 보호되며, 요약 후 7일 내 자동 삭제됩니다. GDPR 및 개인정보 보호법 준수 – 제3자 공유 없음."
        },
        {
          q: "개인화는 어떻게 되나요?",
          a: "관심사, 직무, 과거 사용 패턴을 학습해 맞춤 피드를 제공합니다. 마케터라면 시장 인사이트, 연구원이라면 논문 요약 위주로 자동 큐레이션."
        },
      ].map((faq, i) => (
        <details 
          key={i}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(139,92,246,0.2)",
            borderRadius: "20px",
            padding: "24px",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(139,92,246,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
        >
          <summary style={{
            fontSize: "18px",
            fontWeight: 600,
            listStyle: "none",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#fff",
            outline: "none",
          }}>
            {faq.q}
            <span style={{ 
              fontSize: "20px", 
              transition: "transform 0.3s ease",
              marginLeft: "12px"
            }}>▼</span>
          </summary>
          <p style={{
            marginTop: "16px",
            fontSize: "16px",
            opacity: 0.8,
            lineHeight: 1.7,
            paddingLeft: "4px",
            color: "#ddd"
          }}>
            {faq.a}
          </p>
        </details>
      ))}
    </div>

    {/* xtract 스타일 CTA 추가 */}
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <p style={{ fontSize: "16px", opacity: 0.7, marginBottom: "24px" }}>
        더 궁금한 점이 있나요?
      </p>
      <button 
        onClick={handleExplore}
        style={{
          padding: "14px 32px",
          borderRadius: "50px",
          background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
          border: "none",
          color: "#fff",
          fontSize: "16px",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        지금 무료로 시작하기
      </button>
    </div>
  </div>
</section>
      {/* 전역 애니메이션 */}
      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style> 
    </div>
  );
}