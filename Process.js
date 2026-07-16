"use client";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: "사업 영역" },
    { href: "#tennis", label: "진행 대회" },
    { href: "#process", label: "진행 방식" },
    { href: "#contact", label: "문의" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? "rgba(14,26,43,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--night-3)" : "1px solid transparent",
        transition: "background .3s, border-color .3s",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 74,
        }}
      >
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Logo />
        </a>

        <nav className="hide-mobile" style={{ display: "flex", gap: 34 }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: "var(--ink-soft)",
                transition: "color .15s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--lime)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--ink-soft)")}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary hide-mobile" style={{ padding: "11px 22px", fontSize: 14 }}>
          대회 문의하기
        </a>

        <button
          className="hide-desktop"
          aria-label="메뉴 열기"
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--ink)",
            cursor: "pointer",
          }}
          data-mobile-toggle
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          style={{
            background: "var(--night-2)",
            borderTop: "1px solid var(--night-3)",
            padding: "16px 24px 24px",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ display: "block", padding: "12px 0", fontSize: 17, fontWeight: 500, borderBottom: "1px solid var(--night-3)" }}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: 18, width: "100%", justifyContent: "center" }}>
            대회 문의하기
          </a>
        </nav>
      )}

      <style>{`
        @media (max-width: 760px) {
          [data-mobile-toggle] { display: block !important; }
        }
        @media (min-width: 761px) {
          .hide-desktop { display: none !important; }
        }
      `}</style>
    </header>
  );
}

function Logo() {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          background: "var(--lime)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-display)",
          fontSize: 20,
          color: "var(--night)",
        }}
      >
        S
      </span>
      <span style={{ fontFamily: "var(--font-display)", fontSize: 21, letterSpacing: "0.01em" }}>
        스포앤마케팅
      </span>
    </span>
  );
}
