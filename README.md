# FakeCheck AI — Frontend

**Projeto Integrador (PI)**

O **FakeCheck AI Frontend** é a interface web responsável por permitir que usuários realizem análises de confiabilidade em notícias, artigos, publicações e conteúdos extraídos de imagens.

A aplicação consome a API do projeto FakeCheck AI, oferecendo uma experiência simples e intuitiva para envio de URLs e imagens, visualização de resultados e interpretação dos indicadores de confiabilidade gerados pelo sistema.

---

# Equipe de Desenvolvimento

* José Fernando de Lima Amorim
* Marcello Henrique
* Carlos Eduardo
* Glewbber Spindolla

Professor Orientador:

* André Silva

---

# Objetivo do Projeto

Desenvolver uma interface moderna, responsiva e acessível para interação com o sistema de análise de confiabilidade do FakeCheck AI.

O frontend permite:

* Analisar notícias através de URLs;
* Analisar imagens contendo textos;
* Visualizar scores de confiabilidade;
* Exibir classificações de conteúdo;
* Apresentar evidências e indicadores encontrados;
* Facilitar a interpretação dos resultados pelo usuário.

---

# Tecnologias Utilizadas

## Frontend

* React 18
* TypeScript
* Vite
* TailwindCSS
* Axios
* TanStack Query
* Framer Motion

---

# Arquitetura da Solução

Usuário

↓

Frontend (React + TypeScript)

↓

API FakeCheck AI (FastAPI)

↓

Processamento

* Extração de conteúdo
* OCR
* Inteligência Artificial
* Sistema de Scoring

↓

Resultado da Análise

---

# Funcionalidades

## Análise por URL

O usuário informa o endereço de uma notícia ou artigo.

O frontend:

1. Envia a URL para a API.
2. Aguarda o processamento.
3. Exibe o resultado da análise.
4. Apresenta score e classificação.

---

## Análise por Imagem

O usuário envia uma imagem.

O frontend:

1. Realiza upload da imagem.
2. Envia o arquivo para a API.
3. Aguarda o processamento OCR.
4. Exibe os resultados da análise.

---

## Visualização dos Resultados

Após a análise, o sistema apresenta:

* Score de confiabilidade
* Classificação do conteúdo
* Resumo da análise
* Informações da fonte
* Indicadores encontrados
* Pontos positivos
* Pontos de atenção
* Possíveis inconsistências

---

# Estrutura do Projeto

```text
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
│   ├── PointsCards.tsx
│   ├── AnalysisHistory.tsx
│   ├── ErrorBanner.tsx
│   └── Footer.tsx
├── hooks/
├── lib/
├── types/
├── App.tsx
├── main.tsx
└── index.css
```

---

# Configuração do Ambiente

## 1. Instalar Dependências

```bash
npm install
```

---

## 2. Configurar Variáveis de Ambiente

Criar o arquivo `.env`:

```env
VITE_API_URL=http://localhost:8000
```

---

## 3. Executar em Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:5173
```

---

## 4. Build para Produção

```bash
npm run build
npm run preview
```

---

# Integração com o Backend

O frontend consome os seguintes endpoints da API:

### Análise de URL

```http
POST /api/analyze/url
```

Exemplo:

```json
{
  "url": "https://exemplo.com/noticia"
}
```

---

### Análise de Imagem

```http
POST /api/analyze/image
```

Tipo:

```text
multipart/form-data
```

Campo:

```text
file
```

---

### Health Check

```http
GET /api/health
```

---

# Recursos da Interface

* Interface responsiva
* Suporte a desktop e dispositivos móveis
* Upload de imagens por drag-and-drop
* Indicador visual de score
* Tema claro e escuro
* Histórico local das análises
* Loading durante processamento
* Tratamento amigável de erros
* Integração com API FastAPI

---

# Repositórios do Projeto

## Backend

Responsável por:

* OCR
* Extração de conteúdo
* Integração com IA
* Sistema de pontuação

## Frontend

Responsável por:

* Interface do usuário
* Upload de arquivos
* Exibição de resultados
* Consumo da API

---

# Considerações Finais

O FakeCheck AI Frontend foi desenvolvido para proporcionar uma experiência simples e intuitiva na análise de conteúdos digitais, permitindo que usuários obtenham rapidamente informações sobre a confiabilidade de notícias, textos e publicações encontradas na internet.

A aplicação atua como camada de interação entre o usuário e a API do FakeCheck AI, apresentando os resultados de forma clara e acessível.
