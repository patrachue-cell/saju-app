# 🌌 Saju Blueprint (사주 블루프린트)
> **Discover Your Cosmic Resonance Through the Ancient Wisdom of Korean Saju**

Saju Blueprint is a premium, modern web application that calculates and visualizes your **Four Pillars of Destiny (사주명리학, 四柱命理學)**. By aligning the precise mathematical coordinates of your birth time with the celestial cycles, the application reveals your elemental balance, core personality traits (Day Master), financial/career outlook, and 10-year luck cycle (대운, 大運).

Designed specifically to bridge the gap between traditional Eastern wisdom and modern Western audiences, it provides intuitive English interpretations alongside authentic Korean astrological terminology.

---

## ✨ Key Features (주요 기능)

### 1. **Accurate Four Pillars Engine (사주 8자 엔진)**
* Calculates the **Four Pillars** (Year, Month, Day, Hour) and **Eight Characters** (천간/지직) using authentic astronomical rules.
* Adjusts the **Month Branch** dynamically based on the 24 solar terms (절기 - e.g., transitioning at *Ipchun* / Spring Begins).
* Incorporates the **Day-Hour Stem Rule (시두법)** and **Year-Month Stem Rule (월두법)** for precise calculations.

### 2. **Five Elements Balance Analysis (오행 비율 분석)**
* Maps the 8 characters to the **Five Cosmic Elements (오행, 五行)**: Wood (木), Fire (火), Earth (土), Metal (金), and Water (水).
* Displays a detailed ratio breakdown in an interactive, visual interface so users can see which element governs or lacks in their energetic makeup.

### 3. **Day Master & Personality Readings (일간 분석)**
* Determines your **Day Master (일간, 日干)**—the core element representing your true self.
* Provides high-fidelity descriptions for all 10 Heavenly Stems (e.g., Yang Wood 甲 as a towering resilient tree, Yin Metal 辛 as elegant refined jewelry).

### 4. **10-Year Luck Cycle (대운, 大運) Dashboard**
* Projects the **Daeun (대운)** cycles which dictate major shifts in life paths and luck every 10 years.
* Explains the elemental influence of each decade-long cycle.

### 5. **Multi-profile Saving & Management (프로필 관리)**
* Integrates with **Firebase Firestore** to allow authenticated users to save, edit, and delete multiple birth charts (e.g., friends, family, partners).
* Ideal for comparing compatibility and keeping a directory of cosmic profiles.

### 6. **Cinematic & Immersive UI/UX (수려한 디자인)**
* Features an atmospheric dark mode styled with **glassmorphism**, smooth gradients, and interactive hover effects.
* Features a dynamic particle background (`StarField.tsx`) simulating a clear night sky.

---

## 🛠️ Technology Stack (기술 스택)

* **Framework:** Next.js 16 (App Router)
* **Language:** TypeScript, React 19
* **Styling:** Tailwind CSS (v4)
* **Backend & Database:** Firebase (Authentication & Firestore)
* **Deployment Ready:** Vercel / Firebase Hosting

---

## 📂 Project Architecture (프로젝트 구조)

```text
├── public/                  # Static assets (images, icons)
└── src/
    ├── app/                 # Next.js Page Routes
    │   ├── page.tsx         # Hero / Landing Page
    │   ├── input/           # Birth detail input form
    │   ├── chart/           # Four Pillars & Five Elements display
    │   ├── insights/        # Saju depth reading & Daeun cycle charts
    │   ├── login/           # Authentication portal (Firebase Auth)
    │   ├── profiles/        # Save/load saved Saju profiles
    │   ├── globals.css      # Core Design System & Tokens
    │   └── layout.tsx       # StarField overlay & global shell
    ├── components/
    │   ├── Navbar.tsx       # Premium glassmorphic navigation
    │   └── StarField.tsx    # Interactive background canvas
    └── utils/
        ├── saju.ts          # Core Saju Calculation Engine
        └── firebase.ts      # Firebase configuration & client SDKs
```

---

## 🧮 How the Saju Engine Works (사주 연산 알고리즘)

The calculation logic residing in `src/utils/saju.ts` follows these structured steps:

1. **Day Pillar (일주):** Calculated relative to the epoch **January 1, 2000 (戊午 - index 54)**. It counts the elapsed days, loops in cycles of 60, and determines the stem and branch index.
2. **Year Pillar (년주):** Calculates the calendar year, correcting for births occurring before *Ipchun* (typically Feb 4th), which mathematically belong to the previous zodiac year.
3. **Month Pillar (월주):** Utilizes the *Year-Month Stem Rule* (월두법) to find the monthly stem based on the year's stem, with the branch determined by solar terms.
4. **Hour Pillar (시주):** Maps the birth hour to one of the 12 double-hour branches (e.g., 子 is 23:00-01:00) and applies the *Day-Hour Stem Rule* (시두법).
5. **Ratios & Interpretation:** Evaluates the counts of the 8 characters, maps their corresponding elements, and formats the output structure parsed by the UI.

---

## 🚀 Getting Started (시작하기)

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18+ recommended) installed.

### 2. Installation
Clone this repository and install the dependencies:
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory and append your Firebase configuration keys:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## 📜 Version Control & Development History

This project is version-controlled and maintained on GitHub.
* **Initial Release:** Core calculation engine and database connectivity implemented.
* **Future Roadmap:** Compatibility matching (궁합), localized translations, and PDF chart export.
