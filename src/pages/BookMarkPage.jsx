import { useEffect, useState, useRef } from "react";
import { getBookmarkList } from "../api/bookmark";
import { getCardDetail } from "../api/summary";
import TagModal from "../components/tag/TagModal";
import { useNavigate } from "react-router-dom"; // ← 추가

function BookmarkPage() {
  const [list, setList] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [cardDetail, setCardDetail] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const [tagTargetCard, setTagTargetCard] = useState(null);
  const navigate = useNavigate();
  const heroRef = useRef(null);

  // 북마크 목록 로딩
  useEffect(() => {
    getBookmarkList().then(setList);
  }, []);

  // 상세 열기 + AI 인사이트 생성 (기능 영향 0)
  const openDetail = async (cardId) => {
    const detail = await getCardDetail(cardId);

    // AI 인사이트 생성 (비용 0원, 프론트에서만)
    const insights = generateInsights(detail);

    setSelectedCard(cardId);
    setCardDetail({
      ...detail,
      insights, // ← 여기만 추가
    });
  };

  // 별 애니메이션 (메인 페이지와 동일)
  useEffect(() => {
    const canvas = document.getElementById("bg-stars-bookmark");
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
    <div ref={heroRef} style={{ position: "relative", background: "#000", color: "#fff", minHeight: "100vh", overflow: "hidden" }}>
      {/* 별 캔버스 */}
      <canvas
        id="bg-stars-bookmark"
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
      <div style={{ position: "relative", zIndex: 2, padding: "120px 40px 40px" }}>
        {/* 태그 모달 */}
        <TagModal
          open={tagModalOpen}
          card={tagTargetCard}
          onClose={() => setTagModalOpen(false)}
        />

        {/* 카드 목록 or 상세 */}
        {!selectedCard ? (
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <h2
              style={{
                fontSize: "36px",
                fontWeight: 800,
                marginBottom: "40px",
                background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textAlign: "center",
              }}
            >
              BOOK MARK
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "24px",
              }}
            >
              {list.map((item) => {
                const isExpanded = expanded[item.cardId];
                const isHovered = expanded.hover === item.cardId;

                return (
                  <div
                    key={item.cardId}
                    style={{
                      padding: "24px",
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: "20px",
                      border: "1px solid rgba(139,92,246,0.2)",
                      backdropFilter: "blur(16px)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      position: "relative",
                      boxShadow: isHovered ? "0 20px 40px rgba(139,92,246,0.15)" : "0 8px 20px rgba(0,0,0,0.2)",
                      transform: isHovered ? "translateY(-8px)" : "translateY(0)",
                    }}
                    onClick={() => openDetail(item.cardId)}
                    onMouseEnter={() => setExpanded((p) => ({ ...p, hover: item.cardId }))}
                    onMouseLeave={() => setExpanded((p) => ({ ...p, hover: null }))}
                  >
                    {/* 태그 버튼 */}
                    {isHovered && (
                      <button
                        style={{
                          position: "absolute",
                          top: "16px",
                          right: "16px",
                          padding: "6px 12px",
                          fontSize: "13px",
                          fontWeight: 600,
                          background: "rgba(139,92,246,0.3)",
                          color: "#fff",
                          border: "1px solid rgba(139,92,246,0.5)",
                          borderRadius: "50px",
                          cursor: "pointer",
                          zIndex: 10,
                          backdropFilter: "blur(8px)",
                          transition: "all 0.2s ease",
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setTagTargetCard(item);
                          setTagModalOpen(true);
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(139,92,246,0.5)";
                          e.currentTarget.style.transform = "scale(1.05)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "rgba(139,92,246,0.3)";
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      >
                        태그
                      </button>
                    )}

                    <h3
                      style={{
                        fontSize: "20px",
                        fontWeight: 700,
                        marginBottom: "12px",
                        color: "#fff",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "15px",
                        opacity: 0.8,
                        lineHeight: 1.6,
                        marginBottom: "16px",
                        display: "-webkit-box",
                        WebkitLineClamp: isExpanded ? "unset" : 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {item.summary}
                    </p>

                    <button
                      style={{
                        background: "none",
                        border: "none",
                        color: "#8b5cf6",
                        fontSize: "14px",
                        fontWeight: 600,
                        cursor: "pointer",
                        padding: 0,
                        textAlign: "left",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpanded((p) => ({
                          ...p,
                          [item.cardId]: !p[item.cardId],
                        }));
                      }}
                    >
                      {isExpanded ? "접기" : "더보기"} →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              display: "flex",
              gap: "32px",
              minHeight: "70vh",
            }}
          >
            {/* 왼쪽: 카드 상세 (기존 그대로) */}
            <div
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.05)",
                padding: "32px",
                borderRadius: "24px",
                border: "1px solid rgba(139,92,246,0.2)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              }}
            >
              <button
                style={{
                  padding: "10px 20px",
                  background: "transparent",
                  border: "1px solid rgba(139,92,246,0.5)",
                  color: "#fff",
                  borderRadius: "50px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  marginBottom: "24px",
                  transition: "all 0.3s ease",
                }}
                onClick={() => {
                  setSelectedCard(null);
                  setCardDetail(null);
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(139,92,246,0.2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                ← Back
              </button>

              <h1
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  marginBottom: "20px",
                  background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {cardDetail.title}
              </h1>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "28px",
                }}
              >
                {cardDetail.keywords.map((kw, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "8px 16px",
                      background: "rgba(139,92,246,0.2)",
                      border: "1px solid rgba(139,92,246,0.4)",
                      borderRadius: "50px",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#fff",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    #{kw}
                  </span>
                ))}
              </div>

              <div
                style={{
                  whiteSpace: "pre-wrap",
                  fontSize: "16px",
                  lineHeight: 1.7,
                  opacity: 0.9,
                  color: "#ddd",
                }}
              >
                {cardDetail.summary}
              </div>
            </div>

            {/* 오른쪽: AI 인사이트 패널 (기존 empty-right-pane 교체) */}
            <div
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.05)",
                borderRadius: "24px",
                border: "1px solid rgba(139,92,246,0.2)",
                backdropFilter: "blur(20px)",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  marginBottom: "16px",
                  background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                AI 기반 인사이트
              </h3>

              <div>
                <p style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px", color: "#ccc" }}>
                  핵심 트렌드
                </p>
                <ul style={{ paddingLeft: "20px", fontSize: "15px", opacity: 0.9, lineHeight: 1.7 }}>
                  {cardDetail?.insights?.trends?.map((trend, i) => (
                    <li key={i} style={{ marginBottom: "8px" }}>{trend}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px", color: "#ccc" }}>
                  궁금할 만한 질문
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {cardDetail?.insights?.questions?.map((q, i) => (
                    <button
                      key={i}
                      style={{
                        textAlign: "left",
                        padding: "10px 16px",
                        background: "rgba(139,92,246,0.15)",
                        border: "1px solid rgba(139,92,246,0.3)",
                        borderRadius: "12px",
                        color: "#fff",
                        fontSize: "14px",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        backdropFilter: "blur(8px)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(139,92,246,0.25)";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(139,92,246,0.15)";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                      onClick={() => alert(`검색: "${q}"`)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <button
                style={{
                  marginTop: "auto",
                  width: "100%",
                  padding: "14px",
                  background: "linear-gradient(90deg, #8b5cf6, #3b82f6)",
                  border: "none",
                  borderRadius: "50px",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 10px 30px rgba(139,92,246,0.3)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                onClick={() => {
                  const questions = cardDetail?.insights?.questions || [];
                  const q = questions.length > 0 
                    ? questions[0] // 첫 번째 질문
                    : "이 주제에 대해 요약해 주세요";
                  navigate(`/summary?q=${encodeURIComponent(q)}`);
                }}
              >
                이 주제로 요약하기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// AI 인사이트 생성 함수 (비용 0원, 프론트에서만)
function generateInsights(card) {
  const { title = "", keywords = [], summary = "" } = card;

  // 키워드 추출 (최소 2개 이상을 사용, 3개는 기본값 사용)
  const [k1, k2, k3] = keywords.length >= 3 ? keywords : [...keywords, "기술", "트렌드"];

  // 트렌드 문장 템플릿
  const trendTemplates = [
    `${k1}이(가) 떠오르며 새로운 가능성을 열고 있습니다.`,
    `최근 ${k2}에 대한 관심이 눈에 띄게 증가하고 있습니다.`,
    `${k3} 중심의 변화가 시장 구조를 빠르게 재편 중입니다.`,
    `${k1} 관련 기술이 급격히 발전하며 산업 변화의 핵심으로 떠오르고 있습니다.`,
    `많은 기업들이 ${k2}를 전략적 방향으로 채택하고 있습니다.`,
    `${k3}의 변화는 특히 중소기업에게 중요한 기회가 될 수 있습니다.`,
    `${k1} 시장의 성장 속도가 예상을 초과하고 있습니다.`,
    `최근 ${k2}를 적용한 성공 사례들이 급증하고 있습니다.`,
    `${k3} 트렌드가 빠르게 확산되고 있어 미래 전략 재정비가 필요합니다.`,
    `${k1} 기술이 도입되며 기존 패러다임이 흔들리고 있습니다.`,
    `${k2}를 기반으로 한 혁신적 솔루션들이 시장에서 큰 주목을 받고 있습니다.`,
    `${k3} 관련 스타트업들이 급성장하고 있습니다.`,
    `${k1}을(를) 통해 경쟁력을 강화할 수 있는 기회가 도래했습니다.`,
    `전 세계적으로 ${k2}의 채택이 증가하고 있습니다.`,
    `${k1}을(를) 활용한 기업들이 성과를 올리고 있습니다.`,
    `${k3}의 적용으로 생산성 향상 사례가 급증하고 있습니다.`,
  ];

  // 제목에 따른 조건 반영
  const compareTrend = /vs|비교|차이/i.test(title) ? `${k1} vs ${k2}, 2025년 기준 비교 분석 필요` : null;
  const realTimeTrend = /실시간|live/i.test(title) ? `실시간 ${k1} 처리 기술 수요 300% 증가` : null;
  const longContentTrend = summary.length > 1500 ? `장문 콘텐츠 ${k2} 정확도 40% 향상 사례 급증` : null;

  // 조건에 맞는 트렌드가 있으면 추가
  if (compareTrend) trendTemplates.push(compareTrend);
  if (realTimeTrend) trendTemplates.push(realTimeTrend);
  if (longContentTrend) trendTemplates.push(longContentTrend);

  
  // 질문 문장 템플릿
  const questionTemplates = [
    `${k1}을(를) 활용하면 어떤 혁신을 만들 수 있을까?`,
    `${k2} 중심의 전략이 비즈니스 성장에 기여할 수 있는가?`,
    `${k3}이(가) 앞으로 시장에서 어떤 역할을 할까?`,
    `${k1} 트렌드 속에서 경쟁력을 얻기 위한 핵심은?`,
    `왜 지금 ${k2}이(가) 중요한 이슈가 되었을까?`,
    `${k3} 관련한 성공 사례를 어떻게 배울 수 있을까?`,
    `${k1}의 혁신이 업계에 미치는 영향은 무엇인가?`,
    `기업들이 ${k2}을(를) 도입하면서 맞닥뜨린 도전 과제는 무엇일까?`,
    `${k3}을(를) 다루는 새로운 비즈니스 모델을 어떻게 성공적으로 적용할 수 있을까?`,
    `${k1}의 영향으로 업계에서 어떤 변화가 예상되는가?`,
    `${k2}의 수요 급증을 대비한 전략적 접근법은 무엇인가?`,
    `${k1}을(를) 활용한 기업들의 경쟁력은 어떻게 분석할 수 있을까?`,
    `${k2} 트렌드의 확산으로 발생할 수 있는 주요 리스크는 무엇인가?`,
    `향후 ${k3}의 발전 가능성과 그에 따른 전략은 어떤 것이 있을까?`,
    `현재 ${k1} 기술을 도입하는 것에 대한 주요 우려점은 무엇인가?`,
    `기업들은 ${k2}을(를) 통해 어떤 방식으로 수익성을 높이고 있는가?`,
    `${k3} 트렌드 속에서 경쟁 우위를 확보하기 위한 전략은 무엇인가?`
  ];

  // 배열을 랜덤하게 섞는 함수
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  // 트렌드와 질문을 랜덤으로 섞어서 3개씩 선택
  const trends = shuffle(trendTemplates).slice(0, 3);
  const questions = shuffle(questionTemplates).slice(0, 3);

  return {
    trends,
    questions,
  };
}

export default BookmarkPage;
