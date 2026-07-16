export default function Process() {
  const steps = [
    { n: "01", t: "상담·기획", d: "종목·규모·예산을 함께 정하고 대회 콘셉트를 설계합니다." },
    { n: "02", t: "준비·홍보", d: "경기장 섭외, 참가자 모집, 현장 브랜딩을 동시에 진행합니다." },
    { n: "03", t: "대회 운영", d: "드로우 편성, 심판 배치, 실시간 대진 관리로 당일을 책임집니다." },
    { n: "04", t: "정산·리포트", d: "결과 정리와 성과 리포트로 다음 대회를 준비합니다." },
  ];

  return (
    <section id="process" className="section">
      <div className="container">
        <span className="eyebrow">How it works</span>
        <h2 className="section-title">한 번 맡기면, <span className="hl">끝까지</span></h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 0, marginTop: 52, border: "1px solid var(--night-3)", borderRadius: "var(--radius)", overflow: "hidden" }}>
          {steps.map((s, i) => (
            <div
              key={s.n}
              style={{
                padding: "34px 26px",
                borderRight: i < steps.length - 1 ? "1px solid var(--night-3)" : "none",
                borderBottom: "1px solid var(--night-3)",
                background: "var(--night-2)",
              }}
            >
              <div className="display hl" style={{ fontSize: 26 }}>{s.n}</div>
              <h3 style={{ fontSize: 19, fontWeight: 700, marginTop: 14 }}>{s.t}</h3>
              <p style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 8 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
