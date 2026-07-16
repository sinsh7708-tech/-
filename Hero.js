export default function Services() {
  const items = [
    {
      tag: "01",
      title: "대회 개최",
      desc: "종목 선정부터 드로우 편성, 심판·진행 인력 배치, 시상까지. 전국 규모 대회를 안정적으로 운영합니다.",
      points: ["대진표·드로우 편성", "심판·운영 인력 수급", "경기장 섭외·세팅"],
    },
    {
      tag: "02",
      title: "대회 홍보",
      desc: "참가자 모집부터 현장 브랜딩까지. SNS·커뮤니티·현장 배너로 대회의 존재감을 극대화합니다.",
      points: ["참가자 모집 마케팅", "SNS·커뮤니티 홍보", "현장 배너·포토존"],
    },
    {
      tag: "03",
      title: "행사 대행",
      desc: "기업·기관 스포츠 행사를 대신 기획하고 운영합니다. 예산 설계부터 당일 진행까지 원스톱으로 제공합니다.",
      points: ["기업 스포츠 이벤트", "예산 설계·정산", "현장 총괄 운영"],
    },
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <span className="eyebrow">What we do</span>
        <h2 className="section-title">
          경기가 열리기까지,<br /><span className="hl">전부 우리가 합니다</span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 52 }}>
          {items.map((it) => (
            <article
              key={it.tag}
              style={{
                background: "var(--night-2)",
                border: "1px solid var(--night-3)",
                borderRadius: "var(--radius)",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div className="display" style={{ fontSize: 40, color: "var(--night-3)" }}>{it.tag}</div>
              <h3 className="display" style={{ fontSize: 27, marginTop: 6 }}>{it.title}</h3>
              <p style={{ color: "var(--ink-soft)", fontSize: 15, marginTop: 12 }}>{it.desc}</p>
              <ul style={{ listStyle: "none", marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                {it.points.map((p) => (
                  <li key={p} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--ink)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: 2, background: "var(--lime)", flex: "none" }} />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
