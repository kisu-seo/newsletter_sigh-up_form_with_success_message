# Front-end Style Guide

## Layout

The designs were created to the following widths:

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

> 💡 These are just the design sizes. Ensure content is responsive and meets WCAG requirements by testing the full range of screen sizes from 320px to large screens.

---

## Colors

### White

| 구분 | 값 |
|------|----|
| HEX  | `#FFFFFF` |
| RGB  | 255, 255, 255 |
| HSL  | 0°, 100%, 100% |

### Grey

| 구분 | 값 |
|------|----|
| HEX  | `#949494` |
| RGB  | 148, 148, 148 |
| HSL  | 0°, 0%, 58% |

### Blue (Primary Dark)

#### Blue 800 (가장 어두운 네이비 — 주요 텍스트, 배경)

| 구분 | 값 |
|------|----|
| HEX  | `#242742` |
| RGB  | 36, 39, 66 |
| HSL  | 234°, 29%, 20% |

#### Blue 700 (약간 밝은 네이비 — 카드 배경 등)

| 구분 | 값 |
|------|----|
| HEX  | `#36384D` |
| RGB  | 54, 56, 77 |
| HSL  | 235°, 18%, 26% |

### Red (Primary Accent — 버튼, 강조 색상)

| 구분 | 값 |
|------|----|
| HEX  | `#FF6155` |
| RGB  | 255, 97, 85 |
| HSL  | 4°, 100%, 67% |

### Gradient 4 (버튼 호버, 그라디언트 배경)

| 구분 | 시작 색상 (Left) | 끝 색상 (Right) |
|------|-----------------|-----------------|
| HEX  | `#FF6A3A`       | `#FF527B`       |
| RGB  | 255, 106, 58    | 255, 82, 123    |
| HSL  | 15°, 100%, 61%  | 346°, 100%, 66% |

> 💡 CSS 적용 예시: `background: linear-gradient(to right, #FF6A3A, #FF527B);`

---

## Typography

### Font Family

- Family: [Roboto](https://fonts.google.com/specimen/Roboto)
- Weights: 400 (Regular), 700 (Bold)

### Text Presets (타이포그래피 프리셋)

#### Text Preset 1 — 데스크톱 대형 제목 (Hero Title)

| 속성 | 값 |
|------|----|
| 폰트 | Roboto Bold |
| 크기 | 56px |
| 행간 (Line Height) | 100% |
| 자간 (Letter Spacing) | 0px |

#### Text Preset 1 (Mobile) — 모바일 대형 제목

| 속성 | 값 |
|------|----|
| 폰트 | Roboto Bold |
| 크기 | 40px |
| 행간 (Line Height) | 100% |
| 자간 (Letter Spacing) | 0px |

#### Text Preset 2 (Bold) — 본문 강조 텍스트

| 속성 | 값 |
|------|----|
| 폰트 | Roboto Bold |
| 크기 | 16px |
| 행간 (Line Height) | 150% |
| 자간 (Letter Spacing) | 0px |

#### Text Preset 2 (Regular) — 일반 본문 텍스트

| 속성 | 값 |
|------|----|
| 폰트 | Roboto Regular (400) |
| 크기 | 16px |
| 행간 (Line Height) | 150% |
| 자간 (Letter Spacing) | 0px |

#### Text Preset 3 — 소형 레이블 / 캡션 텍스트

| 속성 | 값 |
|------|----|
| 폰트 | Roboto Bold |
| 크기 | 12px |
| 행간 (Line Height) | 150% |
| 자간 (Letter Spacing) | 0px |

---

## Spacing (간격 시스템)

8px 기반의 스페이싱 스케일을 사용합니다.

| 토큰 이름 | 픽셀값 |
|-----------|--------|
| spacing-100 | 8px  |
| spacing-200 | 16px |
| spacing-300 | 24px |
| spacing-400 | 32px |
| spacing-500 | 40px |
| spacing-600 | 48px |
| spacing-800 | 64px |
| spacing-900 | 72px |
| spacing-1300 | 104px |

> 💡 CSS 변수 적용 예시:
> ```css
> :root {
>   --spacing-100: 8px;
>   --spacing-200: 16px;
>   --spacing-300: 24px;
>   --spacing-400: 32px;
>   --spacing-500: 40px;
>   --spacing-600: 48px;
>   --spacing-800: 64px;
>   --spacing-900: 72px;
>   --spacing-1300: 104px;
> }
> ```