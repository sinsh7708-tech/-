"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", org: "", phone: "", type: "대회 개최", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = () => {
    if (!form.name || !form.phone) {
      alert("이름과 연락처를 입력해 주세요.");
      return;
    }
    const subject = encodeURIComponent(`[홈페이지 문의] ${form.type} - ${form.name}`);
    const body = encodeURIComponent(
      `문의 유형: ${form.type}\n이름: ${form.name}\n단체/기업: ${form.org}\n연락처: ${form.phone}\n\n내용:\n${form.message}`
    );
    // 실제 운영 시 이 주소를 회사 이메일로 교체하세요
    window.location.href = `mailto:contact@spoand.co.kr?subject=${subject}&body=${body}`;
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 16px",
    background: "var(--night)",
    border: "1px solid var(--night-3)",
    borderRadius: 10,
    color: "var(--ink)",
    fontSize: 15,
    fontFamily: "inherit",
    outline: "none",
  };

  return (
    <section id="contact" className="section" style={{ background: "var(--night-2)", borderTop: "1px solid var(--night-3)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48 }}>
          {/* 왼쪽 안내 */}
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-title">대회를<br /><span className="hl">시작해 볼까요</span></h2>
            <p style={{ color: "var(--ink-soft)", fontSize: 16, marginTop: 20 }}>
              대회 개최, 홍보, 기업 스포츠 행사까지. 어떤 규모든 편하게 문의해 주세요.
              담당자가 확인 후 빠르게 연락드립니다.
            </p>

            <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 16 }}>
              <ContactRow label="이메일" value="contact@spoand.co.kr" />
              <ContactRow label="전화" value="문의 폼으로 남겨주세요" />
              <ContactRow label="사업 영역" value="대회 개최 · 홍보 · 행사 대행" />
            </div>
          </div>

          {/* 오른쪽 폼 */}
          <div style={{ background: "var(--night)", border: "1px solid var(--night-3)", borderRadius: "var(--radius)", padding: 30 }}>
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={labelStyle}>이름 *</label>
                  <input style={inputStyle} value={form.name} onChange={update("name")} placeholder="홍길동" />
                </div>
                <div>
                  <label style={labelStyle}>단체 / 기업</label>
                  <input style={inputStyle} value={form.org} onChange={update("org")} placeholder="OO시체육회" />
                </div>
              </div>

              <div>
                <label style={labelStyle}>연락처 *</label>
                <input style={inputStyle} value={form.phone} onChange={update("phone")} placeholder="010-0000-0000" />
              </div>

              <div>
                <label style={labelStyle}>문의 유형</label>
                <select style={inputStyle} value={form.type} onChange={update("type")}>
                  <option>대회 개최</option>
                  <option>대회 홍보</option>
                  <option>행사 대행</option>
                  <option>기타 문의</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>내용</label>
                <textarea
                  style={{ ...inputStyle, minHeight: 110, resize: "vertical" }}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="대회 규모, 희망 시기, 종목 등을 자유롭게 적어주세요."
                />
              </div>

              <button className="btn btn-primary" style={{ justifyContent: "center", width: "100%" }} onClick={submit}>
                문의 보내기
              </button>
              <p style={{ fontSize: 12, color: "var(--ink-mute)", textAlign: "center" }}>
                버튼을 누르면 메일 앱이 열립니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const labelStyle = { display: "block", fontSize: 13, color: "var(--ink-soft)", marginBottom: 7, fontWeight: 500 };

function ContactRow({ label, value }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "baseline", borderBottom: "1px solid var(--night-3)", paddingBottom: 14 }}>
      <span style={{ fontSize: 13, color: "var(--ink-mute)", width: 72, flex: "none" }}>{label}</span>
      <span style={{ fontSize: 15, color: "var(--ink)" }}>{value}</span>
    </div>
  );
}
