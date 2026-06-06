# FakeCheck AI — Frontend

Interface web para análise de confiabilidade de URLs e imagens.

## Tecnologias

- React 18 + TypeScript
- Vite
- TailwindCSS
- Framer Motion
- Axios
- TanStack Query

## Setup

### 1. Instalar dependências

```bash
cd fakecheck-frontend
npm install
```

### 2. Configurar variável de ambiente

```bash
cp .env.example .env
```

Edite `.env`:
```
VITE_API_URL=http://localhost:8000
```

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:5173

### 4. Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── components/
│   ├── Header.tsx
│   ├── ThemeToggle.tsx
│   ├── UrlForm.tsx
│   ├── ImageForm.tsx
│   ├── LoadingScreen.tsx
│   ├── ResultPanel.tsx
│   ├── ScoreCard.tsx
│   ├── SummaryCard.tsx
│   ├── SourceCard.tsx
│   ├── IndicatorsCard.tsx
│   ├── PointsCards.tsx        ← PositivePoints, AttentionPoints, InconsistenciesCard
│   ├── AnalysisHistory.tsx
│   ├── ErrorBanner.tsx
│   └── Footer.tsx
├── hooks/
│   ├── useTheme.ts
│   └── useHistory.ts
├── lib/
│   └── api.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Funcionalidades

- Análise de URL e imagem (drag-and-drop)
- Score visual com anel animado (0-100)
- Dark mode / Light mode persistido
- Histórico local (últimas 10 análises)
- Loading com mensagens rotativas
- Tratamento de erros amigável
- Health check automático da API
- Totalmente responsivo
