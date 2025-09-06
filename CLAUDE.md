# 🏠 모던/미니멀 가구 브랜드 웹사이트 개발 명세서

## 📋 프로젝트 개요

### 목표
30-40대 타겟의 모던/미니멀 가구 브랜드를 위한 "집을 둘러보는 경험"을 제공하는 프리미엄 웹사이트 구축

### 핵심 컨셉
- **Virtual Home Tour**: 실제 집을 방문하는 듯한 공간 중심 네비게이션
- **Quiet Luxury**: 절제된 미니멀리즘과 프리미엄 경험
- **Spatial Storytelling**: 제품이 아닌 라이프스타일 중심의 스토리텔링

---

## 🎨 디자인 시스템

### 색상 팔레트

```css
/* Primary Colors - 메인 컬러 */
--color-primary-white: #FFFFFF;
--color-off-white: #FAFAF8;
--color-warm-white: #F7F5F2;

/* Neutral Colors - 중성 컬러 */
--color-light-gray: #E5E2DD;
--color-medium-gray: #B8B5B0;
--color-warm-gray: #8C8983;
--color-charcoal: #3A3937;
--color-deep-black: #1A1918;

/* Accent Colors - 악센트 컬러 */
--color-warm-beige: #D4C5B9;
--color-soft-brown: #A08970;
--color-deep-brown: #6B5D54;

/* Interactive States - 인터랙션 상태 */
--color-hover: rgba(26, 25, 24, 0.04);
--color-active: rgba(26, 25, 24, 0.08);
--color-focus: rgba(160, 137, 112, 0.15);

/* Gradients - 그라디언트 */
--gradient-overlay: linear-gradient(180deg, transparent 0%, rgba(26, 25, 24, 0.4) 100%);
--gradient-soft: linear-gradient(135deg, #FAFAF8 0%, #F7F5F2 100%);
```

### 타이포그래피

```css
/* Font Families */
--font-primary: 'Pretendard', -apple-system, sans-serif;  /* 본문용 */
--font-display: 'Noto Serif KR', 'Georgia', serif;        /* 디스플레이용 */
--font-mono: 'JetBrains Mono', monospace;                 /* 숫자/코드용 */

/* Font Sizes - Desktop */
--text-hero: clamp(48px, 5vw, 72px);      /* 히어로 타이틀 */
--text-h1: clamp(36px, 4vw, 48px);        /* H1 */
--text-h2: clamp(28px, 3vw, 36px);        /* H2 */
--text-h3: clamp(20px, 2.5vw, 24px);      /* H3 */
--text-body: 16px;                         /* 본문 */
--text-small: 14px;                        /* 작은 텍스트 */
--text-micro: 12px;                        /* 마이크로 텍스트 */

/* Font Weights */
--weight-light: 300;
--weight-regular: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;

/* Line Heights */
--line-height-tight: 1.2;
--line-height-normal: 1.6;
--line-height-relaxed: 1.8;

/* Letter Spacing */
--letter-spacing-tight: -0.02em;
--letter-spacing-normal: 0;
--letter-spacing-wide: 0.08em;
--letter-spacing-wider: 0.12em;
```

### 스페이싱 시스템

```css
/* Spacing Scale (8px base) */
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
--space-3xl: 64px;
--space-4xl: 96px;
--space-5xl: 128px;

/* Container */
--container-max: 1440px;
--container-padding: 24px;
--container-padding-lg: 48px;
```

### 애니메이션 설정

```css
/* Timing Functions */
--ease-smooth: cubic-bezier(0.23, 1, 0.32, 1);
--ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
--ease-in-out-expo: cubic-bezier(0.87, 0, 0.13, 1);

/* Durations */
--duration-instant: 150ms;
--duration-fast: 300ms;
--duration-normal: 500ms;
--duration-slow: 800ms;
--duration-slower: 1200ms;

/* Transitions */
--transition-default: all var(--duration-fast) var(--ease-smooth);
--transition-slow: all var(--duration-slow) var(--ease-out-expo);
```

---

## 🏗️ 웹사이트 구조

### 1. 페이지 계층 구조

```
/
├── index.html (홈 - Virtual Home Tour)
├── /spaces
│   ├── living-room.html (거실)
│   ├── bedroom.html (침실)
│   ├── study.html (서재)
│   ├── dining.html (다이닝)
│   └── outdoor.html (아웃도어)
├── /collections
│   ├── new-arrivals.html
│   └── signature.html
├── /about
│   ├── brand-story.html
│   └── philosophy.html
├── /showroom
│   └── visit.html
└── /contact
    └── inquiry.html
```

### 2. 컴포넌트 구조

```
components/
├── navigation/
│   ├── MainNav.js          # 메인 네비게이션
│   ├── SpaceSelector.js    # 공간 선택 네비게이션
│   └── MobileMenu.js       # 모바일 메뉴
├── hero/
│   ├── HeroSection.js      # 히어로 섹션
│   └── ScrollIndicator.js  # 스크롤 인디케이터
├── spaces/
│   ├── RoomViewer.js       # 공간 뷰어
│   ├── HotspotExplorer.js  # 핫스팟 탐색
│   └── ProductCard.js      # 제품 카드
├── interactive/
│   ├── ParallaxSection.js  # 패럴랙스 섹션
│   ├── SmoothScroll.js     # 스무스 스크롤
│   └── Cursor.js           # 커스텀 커서
└── ui/
    ├── Button.js
    ├── Modal.js
    └── Loader.js
```

---

## 💻 기술 스택 & 구현 가이드

### 필수 라이브러리

```json
{
  "dependencies": {
    "gsap": "^3.12.4",           // 애니메이션
    "three": "^0.160.0",         // 3D 렌더링
    "lenis": "^1.0.0",           // 스무스 스크롤
    "swiper": "^11.0.0",         // 슬라이더
    "photoswipe": "^5.4.0",      // 이미지 갤러리
    "howler": "^2.2.4"           // 사운드 효과
  }
}
```

### 핵심 기능 구현 가이드

#### 1. Virtual Home Tour 네비게이션

```javascript
// 공간 전환 로직
const roomTransition = {
  duration: 1200,
  ease: "power2.inOut",
  
  // 방 전환 시퀀스
  sequence: [
    { opacity: 1, scale: 1 },      // 현재 방
    { opacity: 0.5, scale: 1.05 }, // 페이드 아웃
    { opacity: 0, scale: 1.1 },    // 완전히 사라짐
    { opacity: 0, scale: 0.95 },   // 새 방 준비
    { opacity: 1, scale: 1 }       // 새 방 진입
  ]
};

// 스크롤 기반 공간 이동
ScrollTrigger.create({
  trigger: ".room-section",
  start: "top top",
  end: "bottom top",
  scrub: 1,
  onUpdate: (self) => {
    // 수평 이동 효과
    gsap.to(".room-content", {
      x: -self.progress * 100 + "%",
      ease: "none"
    });
  }
});
```

#### 2. Hotspot Explorer 구현

```javascript
// 인터랙티브 핫스팟
class HotspotExplorer {
  constructor(container) {
    this.container = container;
    this.hotspots = [];
  }
  
  addHotspot(config) {
    const hotspot = {
      x: config.x,        // 위치 X (%)
      y: config.y,        // 위치 Y (%)
      product: config.product,
      animation: {
        scale: [1, 1.2],
        opacity: [0.7, 1],
        duration: 300
      }
    };
    
    this.hotspots.push(hotspot);
    this.render(hotspot);
  }
  
  render(hotspot) {
    // 핫스팟 DOM 생성 및 애니메이션
    const dot = document.createElement('div');
    dot.className = 'hotspot-dot';
    dot.style.left = `${hotspot.x}%`;
    dot.style.top = `${hotspot.y}%`;
    
    // 호버 효과
    dot.addEventListener('mouseenter', () => {
      this.showProductInfo(hotspot.product);
    });
  }
}
```

#### 3. Ambient Experience (시간대별 조명)

```javascript
// 시간대별 분위기 전환
const ambientModes = {
  morning: {
    filter: "brightness(1.1) contrast(0.95)",
    overlay: "rgba(255, 248, 220, 0.1)",
    shadow: "rgba(0, 0, 0, 0.1)"
  },
  afternoon: {
    filter: "brightness(1) contrast(1)",
    overlay: "transparent",
    shadow: "rgba(0, 0, 0, 0.15)"
  },
  evening: {
    filter: "brightness(0.9) contrast(1.1)",
    overlay: "rgba(255, 147, 0, 0.05)",
    shadow: "rgba(0, 0, 0, 0.25)"
  },
  night: {
    filter: "brightness(0.8) contrast(1.2)",
    overlay: "rgba(0, 20, 60, 0.15)",
    shadow: "rgba(0, 0, 0, 0.35)"
  }
};

// 자동 시간 감지 또는 수동 전환
function setAmbientMode(mode) {
  const settings = ambientModes[mode];
  
  gsap.to(".room-image", {
    filter: settings.filter,
    duration: 2
  });
  
  gsap.to(".ambient-overlay", {
    backgroundColor: settings.overlay,
    duration: 2
  });
}
```

#### 4. Material Story 인터랙션

```javascript
// 소재 디테일 뷰어
class MaterialViewer {
  constructor(element) {
    this.element = element;
    this.init();
  }
  
  init() {
    // 마우스 움직임에 따른 확대
    this.element.addEventListener('mousemove', (e) => {
      const rect = this.element.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      // 텍스처 확대 효과
      gsap.to(this.element, {
        backgroundPosition: `${x * 100}% ${y * 100}%`,
        backgroundSize: "150%",
        duration: 0.3
      });
    });
    
    // 마우스 나가면 원복
    this.element.addEventListener('mouseleave', () => {
      gsap.to(this.element, {
        backgroundPosition: "center",
        backgroundSize: "100%",
        duration: 0.5
      });
    });
  }
}
```

---

## 📱 반응형 디자인 브레이크포인트

```css
/* Breakpoints */
--breakpoint-mobile: 480px;
--breakpoint-tablet: 768px;
--breakpoint-desktop: 1024px;
--breakpoint-wide: 1440px;

/* Media Queries */
@media (max-width: 767px) {
  /* Mobile */
  --container-padding: 16px;
  --text-hero: 32px;
}

@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablet */
  --container-padding: 32px;
  --text-hero: 48px;
}

@media (min-width: 1024px) {
  /* Desktop */
  --container-padding: 48px;
  --text-hero: 64px;
}
```

---

## 🚀 구현 우선순위

### Phase 1 (MVP)
1. ✅ 기본 레이아웃 구조
2. ✅ 공간별 페이지 구성
3. ✅ 스무스 스크롤
4. ✅ 기본 호버 효과
5. ✅ 반응형 디자인

### Phase 2 (Enhanced)
1. ⏳ Hotspot Explorer
2. ⏳ 공간 전환 애니메이션
3. ⏳ 패럴랙스 효과
4. ⏳ 커스텀 커서

### Phase 3 (Premium)
1. ⏰ 3D 제품 뷰어
2. ⏰ Ambient Experience
3. ⏰ Sound Design
4. ⏰ AR 기능

---

## 📝 Claude Code 전달 시 지시사항

### 초기 세팅 요청
```
"모던 가구 웹사이트를 만들어줘. 
- 위 명세서의 디자인 시스템 적용
- GSAP를 활용한 스무스한 애니메이션
- 공간 중심 네비게이션 (거실, 침실, 서재, 다이닝)
- 미니멀하고 깔끔한 레이아웃
- 30-40대 타겟에 맞는 직관적 UX"
```

### 단계별 구현 요청
```
1단계: "기본 HTML 구조와 CSS 디자인 시스템 세팅"
2단계: "GSAP 스크롤 애니메이션 추가"
3단계: "공간별 페이지와 전환 효과 구현"
4단계: "Hotspot Explorer 기능 추가"
5단계: "모바일 최적화 및 터치 인터랙션"
```

### 특정 기능 요청 예시
```
"거실 페이지에 다음 기능 추가:
- 제품에 호버하면 정보가 나타나는 핫스팟
- 스크롤하면 패럴랙스로 깊이감 표현
- 시간대 모드 전환 버튼 (morning/evening)
- 모바일에서 스와이프로 제품 둘러보기"
```

---

## 🎯 성공 지표

- **로딩 속도**: 3초 이내 FCP (First Contentful Paint)
- **인터랙션**: 모든 애니메이션 60fps 유지
- **접근성**: WCAG 2.1 AA 기준 충족
- **SEO**: Lighthouse 점수 90점 이상
- **브라우저 지원**: Chrome, Safari, Firefox 최신 2개 버전

---

## 📚 참고 레퍼런스

### 벤치마킹 사이트
- [Boffi](https://www.boffi.com) - 공간 중심 네비게이션
- [Vitra](https://www.vitra.com) - 제품 스토리텔링
- [Poliform](https://www.poliform.it) - 미니멀 디자인
- [Minotti](https://www.minotti.com) - 럭셔리 경험
- [Meridiani](https://www.meridiani.it) - 시네마틱 트랜지션

### 디자인 인스피레이션
- Awwwards - Best Furniture Websites
- Behance - Minimal Web Design
- Dribbble - Furniture E-commerce
