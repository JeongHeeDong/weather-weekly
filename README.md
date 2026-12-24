# 일기예보 (weather-weekly)

> 최종 갱신: 2026-12-24 · 버전 0.2.0

현재 위치나 원하는 도시의 현재 날씨, 오늘의 시간대별 예보, 7일 예보를 보여주는 Next.js 웹앱이다. 날씨 데이터는 [Open-Meteo](https://open-meteo.com/)에서 가져오며 API 키가 필요 없다.

기능과 API 명세는 [spec.md](spec.md)를 본다.

## 실행

Node.js 22.18 이상이 필요하다.

```bash
npm install
npm run dev      # 개발 서버 http://localhost:3000
npm run build    # 운영 빌드
npm start        # 운영 서버
npm test         # 단위 테스트
```

## 폴더 구조

```text
src/
├── app/          # 페이지, 레이아웃, API 라우트(weather, geocoding)
├── components/   # 화면 구성 요소
├── context/      # 테마
├── hooks/        # 날씨 조회, 위치 조회
├── lib/          # 캐시, 날씨 코드, 기온 변환, 시간대별 계산
└── types/        # 타입 정의
tests/            # 단위 테스트
docs/             # 설계서와 검토 기록
```
