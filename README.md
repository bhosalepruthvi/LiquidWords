# LiquidWords

Document research and annotation platform inspired by [LiquidText](https://www.liquidtext.net/). Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Project structure

```
src/
├── app/              # App Router pages, layouts, and global styles
│   └── api/          # Backend Route Handlers (REST endpoints)
├── components/       # Shared React UI components
└── lib/              # Utilities, helpers, and shared non-UI logic
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The sample health endpoint is at [http://localhost:3000/api/health](http://localhost:3000/api/health).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run start`| Run production server    |
| `npm run lint` | Run ESLint               |
