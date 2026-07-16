# 스포앤마케팅 홍보 사이트

스포츠 대회 개최·홍보·행사 대행 기업 **스포앤마케팅**의 홍보용 원페이지 웹사이트입니다.
Next.js 14 (App Router)로 제작되어, 나중에 기능·페이지·앱으로 확장할 수 있는 구조입니다.

---

## 빠른 시작 (로컬에서 실행)

컴퓨터에 Node.js(18 이상)가 설치되어 있어야 합니다. ([nodejs.org](https://nodejs.org)에서 설치)

```bash
# 1) 폴더로 이동
cd spoand-site

# 2) 필요한 패키지 설치 (최초 1회)
npm install

# 3) 개발 서버 실행
npm run dev
```

실행 후 브라우저에서 `http://localhost:3000` 을 열면 사이트가 보입니다.

---

## 인터넷에 무료로 올리기 (Vercel 배포)

가장 쉽고 무료인 방법입니다.

1. [github.com](https://github.com) 가입 후, 이 `spoand-site` 폴더를 새 저장소(repository)에 업로드합니다.
2. [vercel.com](https://vercel.com)에 GitHub 계정으로 로그인합니다.
3. "Add New Project" → 방금 올린 저장소를 선택 → "Deploy" 클릭.
4. 1~2분 뒤 `여러분의프로젝트.vercel.app` 주소로 사이트가 열립니다.

이후 GitHub에 파일을 수정해 올릴 때마다 Vercel이 자동으로 사이트를 업데이트합니다.

### 도메인 연결 (선택)
`spoand.co.kr` 같은 주소를 쓰려면, 가비아·후이즈 등에서 도메인을 구입한 뒤
Vercel 프로젝트 설정의 "Domains"에서 연결하면 됩니다.

---

## 내용 수정하는 법

모든 텍스트는 `components/` 폴더 안 파일에 있습니다. 코드 편집기(VS Code 추천)로 열어 수정하세요.

| 수정할 내용 | 파일 |
|---|---|
| 상단 메뉴·로고 | `components/Header.js` |
| 첫 화면 문구·통계 숫자 | `components/Hero.js` |
| 사업 영역 3가지 | `components/Services.js` |
| 진행 중 테니스 대회 | `components/Tennis.js` |
| 진행 방식 4단계 | `components/Process.js` |
| 문의 폼·연락처 | `components/Contact.js` |
| 하단 정보 | `components/Footer.js` |
| 색상·폰트 등 디자인 | `app/globals.css` |

### 꼭 바꿔야 할 것
- `components/Contact.js` 안의 이메일 주소 `contact@spoand.co.kr` 를 **실제 회사 이메일**로 교체하세요.
  (문의 폼 버튼을 누르면 이 주소로 메일이 작성됩니다.)
- `app/layout.js` 의 회사 소개 문구와 도메인 정보를 실제 정보로 업데이트하세요.

---

## 앞으로 확장하려면

이 사이트는 단순 홍보용이지만, 다음으로 키울 수 있습니다.

- **참가 신청 폼 + 데이터 저장**: Supabase(무료 백엔드)를 연결해 신청자를 DB에 저장
- **대회 일정·결과 페이지**: `app/` 폴더에 새 폴더를 만들어 페이지 추가
- **로그인·회원 관리**: Supabase Auth 연동
- **모바일 앱**: React Native로 만들면 이 사이트의 디자인·로직을 상당 부분 재사용 가능

Next.js는 이 모든 확장을 같은 프로젝트 안에서 지원합니다.

---

## 기술 스택
- Next.js 14 (App Router)
- React 18
- 순수 CSS (별도 UI 라이브러리 없음 — 가볍고 커스터마이징 쉬움)
- 폰트: Anton (디스플레이) + Pretendard (본문)
