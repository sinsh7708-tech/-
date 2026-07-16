/* ============================================
   스포앤마케팅 — 디자인 토큰
   컨셉: 야간 경기장 조명 + 전광판
   ============================================ */
:root {
  --night: #0e1a2b;        /* 짙은 나이트블루 (스타디움 밤하늘) */
  --night-2: #14243a;      /* 카드 배경 */
  --night-3: #1c3350;      /* 보더/구분선 */
  --court: #1f7a5a;        /* 코트 그린 (보조 강조) */
  --line: #eaf2ff;         /* 코트 라인 화이트 */
  --lime: #d7f24a;         /* 전광판 라임 (주 강조) */
  --amber: #ffb020;        /* 득점판 앰버 */
  --ink: #f4f8ff;          /* 기본 텍스트 (밝은) */
  --ink-soft: #9db2ce;     /* 보조 텍스트 */
  --ink-mute: #64789a;     /* 흐린 텍스트 */
  --radius: 14px;
  --maxw: 1160px;
  --font-display: 'Anton', 'Archivo Black', system-ui, sans-serif;
  --font-body: 'Pretendard', 'Inter', -apple-system, system-ui, sans-serif;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  background: var(--night);
  color: var(--ink);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }

.container {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0 24px;
}

/* 디스플레이 타이포 */
.display {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 0.95;
  text-transform: uppercase;
}

/* 라임 강조 텍스트 */
.hl { color: var(--lime); }
.hl-amber { color: var(--amber); }

/* eyebrow 라벨 */
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--lime);
}
.eyebrow::before {
  content: "";
  width: 22px; height: 2px;
  background: var(--lime);
}

/* 버튼 */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 28px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.02em;
  cursor: pointer;
  border: none;
  transition: transform .15s ease, background .15s ease, color .15s ease;
}
.btn-primary { background: var(--lime); color: var(--night); }
.btn-primary:hover { transform: translateY(-2px); background: #e4ff5c; }
.btn-ghost { background: transparent; color: var(--ink); border: 1.5px solid var(--night-3); }
.btn-ghost:hover { border-color: var(--lime); color: var(--lime); }

/* 섹션 공통 */
.section { padding: 96px 0; }
.section-tight { padding: 64px 0; }

.section-title {
  font-family: var(--font-display);
  font-size: clamp(34px, 5vw, 58px);
  line-height: 1;
  text-transform: uppercase;
  margin: 16px 0 0;
}

/* 반응형 유틸 */
@media (max-width: 760px) {
  .section { padding: 64px 0; }
  .hide-mobile { display: none !important; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}

/* 접근성 포커스 */
a:focus-visible, button:focus-visible {
  outline: 3px solid var(--lime);
  outline-offset: 3px;
}
