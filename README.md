# CHINA AI ATLAS — 중국 AI 생태계 전략 지형도 (2025–2026)

미국의 AI 빅테크(OpenAI, Google, Anthropic, Meta, NVIDIA, Tesla)와 경쟁하는 중국 AI 생태계 전체를 조망하는 스트래티지 인텔리전스 다크 모드 웹 애플리케이션입니다.

## 수록 데이터 규모
- **106개 기업 · 모그룹 · 핵심 계열사** (5대 산업 축: 빅테크 모그룹 · LLM/생성형AI · 피지컬 AI/로봇 · 자율주행/스마트 EV · AI 반도체/인프라)
- **63명 핵심 인물** (창업자·CEO·수석과학자의 학력·경력 타임라인, 대학 클러스터 및 기업 사관학교 계보)
- **113건 상호 · 교차 투자 링크** (빅테크·완성차·배터리·국가대펀드·글로벌 전략투자자)
- **11대 모그룹 · 계열사 트리**, **6대 미국 빅테크 1:1 매칭 워룸**, **8대 지역 클러스터 레이더 지도**, **2024.11–2026.12 변곡점 타임라인**

## 로컬 실행 & 프로덕션 빌드

```bash
npm install
npm run dev       # 로컬 개발 서버 실행 (http://localhost:5173)
npm run build     # TypeScript 검사 + 프로덕션 빌드 (dist/ 생성)
npm run preview   # 프로덕션 빌드 로컬 미리보기
```

## 배포 방법 (배포 직전 완료 상태)
- `dist/` 정적 번들이 생성되어 있어 **Vercel**, **Netlify**, **Cloudflare Pages** 어디든 `Build Command: npm run build`, `Output Directory: dist`로 즉시 배포할 수 있습니다.
