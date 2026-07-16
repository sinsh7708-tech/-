import "./globals.css";

export const metadata = {
  title: "스포앤마케팅 | 스포츠 대회 개최·홍보·행사 대행",
  description:
    "스포앤마케팅은 스포츠 대회를 기획·개최하고 홍보하는 전문 기업입니다. 전국 테니스 대회 운영을 비롯한 스포츠 행사 대행을 제공합니다.",
  openGraph: {
    title: "스포앤마케팅",
    description: "스포츠 대회 개최·홍보·행사 대행 전문 기업",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
