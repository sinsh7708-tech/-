export default function Hero() {
  return (
    <section id="top" style={{ position: "relative", paddingTop: 150, paddingBottom: 90, overflow: "hidden" }}>
      {/* 배경 조명 효과 */}
      <div aria-hidden style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)", width: 900, height: 500, background: "radial-gradient(ellipse at center, rgba(215,242,74,0.10), transparent 65%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, var(--night-3), transparent)" }} />
        {/* 코트 라인 모티프 */}
        <div style={{ position: "absolute", bottom: -2, left: "50%", transform: "translateX(-50%)", width: "min(760px, 90%)", height: 220, border: "1.5px solid var(--night-3)", borderBottom: "none", borderRadius: "6px 6px 0 0", opacity: 0.5 }} />
        <div style={{ position: "absolute", bottom: -2, left: "50%", transform: "translateX(-50%)", width: 1.5, height: 220, background: "var(--night-3)", opacity: 0.5 }} />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 26 }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            스포츠 대회 · 개최 · 홍보 · 행사 대행
          </span>
        </div>

        <h1 className="display" style={{ fontSize: "clamp(44px, 9vw, 104px)", margin: 0 }}>
          경기장을 만드는<br />
          <span className="hl">기획의 힘</span>
        </h1>

        <p style={{ maxWidth: 620, margin: "28px auto 0", fontSize: "clamp(16px, 2.2vw, 19px)", color: "var(--ink-soft)" }}>
          스포앤마케팅은 스포츠 대회를 기획하고, 알리고, 현장까지 완성합니다.
          선수와 관중이 몰입할 무대를 처음부터 끝까지 책임집니다.
        </p>

        <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 38, flexWrap: "wrap" }}>
          <a href="#contact" className="btn btn-primary">
            대회 개최 문의
            <Arrow />
          </a>
          <a href="#tennis" className="btn btn-ghost">진행 중인 대회 보기</a>
        </div>

        {/* 전광판 스탯 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 1, marginTop: 72, background: "var(--night-3)", border: "1px solid var(--night-3)", borderRadius: "var(--radius)", overflow: "hidden", maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
          {[
            { n: "100+", l: "대회 운영 경험" },
            { n: "32", l: "진행 중 테니스 드로우" },
            { n: "5", l: "동시 운영 코트" },
            { n: "1DAY", l: "당일 완결 운영" },
          ].map((s) => (
            <div key={s.l} style={{ background: "var(--night-2)", padding: "24px 16px" }}>
              <div className="display hl-amber" style={{ fontSize: 34 }}>{s.n}</div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
