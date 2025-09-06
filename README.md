# FUNI - 모던 가구 브랜드 웹사이트

> 30-40대 타겟의 모던/미니멀 가구 브랜드를 위한 "집을 둘러보는 경험"을 제공하는 프리미엄 웹사이트

## ✨ 핵심 컨셉

- **Virtual Home Tour**: 실제 집을 방문하는 듯한 공간 중심 네비게이션
- **Quiet Luxury**: 절제된 미니멀리즘과 프리미엄 경험
- **Spatial Storytelling**: 제품이 아닌 라이프스타일 중심의 스토리텔링

## 🏗️ 프로젝트 구조

```
funi/
├── index.html                  # 메인 홈페이지
├── css/
│   ├── reset.css              # CSS 리셋
│   ├── variables.css          # 디자인 시스템 변수
│   ├── main.css               # 메인 스타일
│   └── spaces.css             # 공간별 페이지 스타일
├── js/
│   ├── main.js                # 메인 JavaScript
│   └── spaces.js              # 공간 페이지 인터랙션
├── spaces/
│   ├── living-room.html       # 거실
│   ├── bedroom.html           # 침실
│   ├── study.html             # 서재
│   ├── dining.html            # 다이닝
│   └── outdoor.html           # 아웃도어
├── about/
│   └── index.html             # 브랜드 스토리
├── showroom/
│   └── index.html             # 쇼룸 정보
└── images/                    # 이미지 폴더
```

## 🎨 주요 기능

### 1. Virtual Home Tour
- 공간 중심의 네비게이션
- 드래그 가능한 360도 룸 뷰
- 인터랙티브 핫스팟 탐색

### 2. 애니메이션 시스템
- GSAP 기반 스무스 애니메이션
- Lenis 스무스 스크롤
- 시차 효과 및 전환 애니메이션

### 3. 반응형 디자인
- 모바일 우선 디자인
- 터치 친화적 인터랙션
- 크로스 브라우저 호환성

## 🚀 사용 기술

### Frontend
- **HTML5**: 시맨틱 마크업
- **CSS3**: CSS Custom Properties, Grid, Flexbox
- **JavaScript (ES6+)**: 모던 JavaScript

### 라이브러리
- **GSAP 3.12.4**: 애니메이션 라이브러리
- **Lenis 1.0**: 스무스 스크롤
- **Pretendard**: 한국어 웹폰트
- **Noto Serif KR**: 디스플레이 폰트

## 📱 반응형 브레이크포인트

- **Mobile**: ~767px
- **Tablet**: 768px ~ 1023px  
- **Desktop**: 1024px ~
- **Wide**: 1440px ~

## 🎯 주요 페이지

### 홈페이지 (`index.html`)
- 풀스크린 히어로 섹션
- 공간 선택 그리드
- 시그니처 컬렉션
- 브랜드 스토리 섹션

### 공간별 페이지 (`spaces/`)
- 문 열고 들어가는 듯한 진입 애니메이션
- 360도 룸 뷰어 (드래그 인터랙션)
- 제품 핫스팟 탐색
- 시간대별 조명 모드

### 브랜드 페이지 (`about/`)
- 브랜드 철학 및 스토리
- 장인정신 소개

### 쇼룸 페이지 (`showroom/`)
- 위치 정보
- 예약 시스템

## 🔧 개발 가이드

### 로컬 개발 환경
```bash
# 로컬 서버 실행 (예: Python)
python -m http.server 8000

# 또는 Node.js serve 사용
npx serve .
```

### 디렉토리 설명
- `/css/variables.css`: 모든 디자인 토큰 정의
- `/js/main.js`: 공통 애니메이션 및 인터랙션
- `/js/spaces.js`: 공간 페이지 전용 기능

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: #FFFFFF, #FAFAF8, #F7F5F2
- **Neutral**: #E5E2DD, #B8B5B0, #8C8983, #3A3937, #1A1918
- **Accent**: #D4C5B9, #A08970, #6B5D54

### 타이포그래피
- **Display**: Noto Serif KR
- **Body**: Pretendard
- **Mono**: JetBrains Mono

## 📋 추가 개발 사항

### 현재 상태
- ✅ 기본 HTML/CSS 구조 완성
- ✅ GSAP 애니메이션 시스템 구축
- ✅ 반응형 디자인 적용
- ✅ 공간별 페이지 구조 완성

### 향후 개발 예정
- 🔄 실제 이미지 교체 필요
- 🔄 백엔드 API 연동 (문의하기, 예약 등)
- 🔄 SEO 최적화
- 🔄 웹 접근성 개선

## 📞 연락처

프로젝트 관련 문의: hello@funi.com