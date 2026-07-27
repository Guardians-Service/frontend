## 🎨 Frontend Project Overview

> ⚠️ 배포/인프라는 클라우드 온리로 재설계 중입니다. 목표 아키텍처는 `Guardians-Infra` 저장소의 `AGENTS.md` ("Target Architecture — Cloud-Only Cost Optimization" 섹션)를 참고하세요.

### 📦 Tech Stack

| 카테고리 | 기술 |
|----------|------|
| **언어** | TypeScript |
| **프레임워크** | React 18 |
| **번들러** | Vite |
| **라우팅** | React Router DOM |
| **API 통신** | Axios |
| **스타일링** | CSS Modules |

---

### 🔐 인증 및 상태 관리

- Context API 기반 전역 상태관리
- 레디스 세션 기반 인증 (withCredentials 포함)
- 쿠키 기반 로그인 유지
- 이메일 인증 / 비밀번호 재설정 연동

---

### 🚀 개발 및 배포

- Vite 기반 초고속 개발 환경
- ESLint + Prettier로 코드 컨벤션 통일
- **Cloudflare Pages** 정적 호스팅 + CDN (배포 대상)
- **GitHub Actions** 기반 CI/CD (빌드 → Cloudflare Pages 배포)
- API 요청은 백엔드가 별도 origin(`api.도메인.com`)으로 분리되므로, API base URL을 상대경로(`/api`)가 아닌 절대 URL로 설정

---

### 🧪 테스트 (예정)

- Jest + React Testing Library 예정

---

### 📚 기타

- Skeleton 컴포넌트, Spinner 활용 로딩 UX 개선
- 반응형 UI 지원 (미디어쿼리 기반)
- Figma 기반 디자인 시스템 적용
- 에러 바운더리 컴포넌트 도입 준비 중

---

> 🛠️ 해당 프로젝트는 백엔드(Spring Boot)와 API 연동을 기반으로 작동합니다.
