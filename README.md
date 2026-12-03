# 🌱 KrishiGuru

**Your Digital Farming Companion** — a complete decision-support web app for new and beginning farmers.

KrishiGuru brings crop knowledge, AI-powered disease diagnosis, irrigation/fertilizer planning, government scheme guidance, and a learning academy together in one clean, mobile-friendly interface.

[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## ✨ Features

- **🌾 Crop Encyclopedia** — 100 crop profiles covering cereals, pulses, oilseeds, vegetables, fruits, spices, and cash crops. Each profile includes sowing/harvest seasons, soil and climate requirements, seed rate, spacing, growth stages, irrigation schedules, fertilizer plans, and spray guidance.
- **🩺 Plant Doctor** — Diagnose crop problems two ways:
  - **AI Disease Scanner** powered by Google Gemini — upload a photo and get the crop, disease, cause, confidence, and organic/chemical remedies.
  - **Interactive Symptom Checker** — filter by affected crop, plant part, and symptoms to find matching diseases.
- **📅 Smart Farm Planner** — Add crops with a planting date and auto-generate a task calendar for irrigation, fertilizer, and spraying. Track and tick off tasks; data persists in your browser.
- **🏛️ Subsidy & Scheme Calculator** — Check eligibility for schemes like PM-KISAN, Soil Health Card, and crop insurance based on state, land size, and crop category.
- **🎓 Beginner's Academy** — 18 bite-sized articles on soil, water, pests, safety, tools, and sustainable farming, with visual guides, FAQs, and embedded videos.
- **🩻 Consult Experts** — An agricultural experts directory listing certified agronomists and plant pathologists, with search, specialization filters, institute/location details, experience, ratings, consultation fees, and availability.
- **🌾 Farmer Story Slideshow** — A rotating gallery of farmer photos in the home hero that automatically cycles every 60 seconds.
- **🌦️ Weather Widget** — Weather-based farming hints right on the home page.
- **🌐 i18n scaffolding** — Translation structure for English and Hindi (with placeholders for Punjabi, Telugu, Tamil, and Marathi).
- **📱 Mobile-first & PWA-ready** — Responsive layout, mobile navigation, and a web manifest. Deployed on Vercel with serverless API routes (static export can be re-enabled for Capacitor APK wrapping).
- **🎨 Polished design system** — Warm stone background, deep forest-green and slate palette, restyled buttons/cards, subtle entrance animations, and a custom animated cursor on desktop.
- **🔖 Bookmarks** — Save crops for quick access.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| UI | React 18, Tailwind CSS 3, Lucide icons |
| State | Zustand (with `localStorage` persistence) |
| AI | Google Gemini API |
| Utilities | date-fns, clsx |
| Deployment | Vercel (serverless API routes) |

---

## 📁 Project Structure

```
krishiguru/
├── public/
│   ├── farmers/                # Farmer photos for the home hero slideshow
│   └── manifest.json           # PWA web manifest
├── src/
│   ├── app/
│   │   ├── page.tsx            # Home / landing page
│   │   ├── layout.tsx          # Root layout
│   │   ├── academy/            # Learning academy
│   │   ├── crops/              # Crop encyclopedia + [slug] detail pages
│   │   ├── doctor/             # Plant doctor (AI scanner + symptom checker)
│   │   ├── planner/            # Farm planner & task calendar
│   │   ├── schemes/            # Subsidy calculator
│   │   ├── doctors/            # Agricultural experts directory
│   │   └── api/
│   │       ├── scan-disease/   # Gemini vision diagnosis endpoint
│   │       └── check-models/   # Gemini model availability check
│   ├── components/
│   │   ├── academy/  crops/  doctor/  home/  layout/  planner/  ui/  weather/
│   │   └── layout/CustomCursor.tsx  # Animated desktop cursor
│   ├── data/
│   │   ├── crops-database.ts   # 100 crop profiles
│   │   ├── diseases-database.ts# 17 disease guides
│   │   └── academy-data.ts     # 18 learning articles
│   └── lib/
│       ├── i18n.ts             # Translations
│       ├── store.ts            # Zustand global store
│       └── utils.ts
├── .env.example                # Environment variable template
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Google Gemini API key ([get one free](https://aistudio.google.com/app/apikey))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/gurdeepcisdasuya-coder/krishiguru.git
cd krishiguru

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
```

Open `.env.local` and add your key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production app |
| `npm run start` | Start the production server |
| `npm run lint` | Run Next.js linting |

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key used by the AI disease scanner | Yes (for AI scanner) |

> ⚠️ **Never commit `.env.local`.** It is already excluded via `.gitignore`. Use `.env.example` as the template.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is provided for educational purposes. Add a license of your choice if you plan to distribute it.

---

## 👤 Author

**Gurdeep Singh Rana**

- GitHub: [@gurdeepcisdasuya-coder](https://github.com/gurdeepcisdasuya-coder)

---

<p align="center">Made with 🌱 for farmers everywhere.</p>
