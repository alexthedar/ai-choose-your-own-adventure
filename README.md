# AI Choose Your Own Adventure

A text-based adventure game powered by Claude AI, styled as a retro CRT terminal. Think Zork meets modern AI — the game generates narrative and choices dynamically, so every playthrough is unique.

## How It Works

You pick a genre (fantasy dungeon, space station, noir detective, or haunted mansion), and Claude acts as a dungeon master — writing atmospheric second-person narrative and presenting 2-4 meaningful choices each turn. Your decisions shape the story as Claude maintains full context of everything that's happened.

The entire experience is wrapped in a green-on-black CRT terminal aesthetic with scanline effects, phosphor glow, typewriter text animation, and a blinking cursor.

## Screenshots

```
┌──────────────────────────────────────────────────────┐
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                                      │
│             ADVENTURE AWAITS                         │
│             SELECT YOUR QUEST                        │
│                                                      │
│  ┌──────────────────────────────────────────┐        │
│  │ > Fantasy Dungeon                       │        │
│  │   Torchlit corridors, ancient magic...  │        │
│  ├──────────────────────────────────────────┤        │
│  │ > Abandoned Space Station               │        │
│  │   Flickering lights, zero gravity...    │        │
│  ├──────────────────────────────────────────┤        │
│  │ > Noir Detective                        │        │
│  │   Rain-slicked streets, femmes fatales..│        │
│  ├──────────────────────────────────────────┤        │
│  │ > Haunted Mansion                       │        │
│  │   Creaking floorboards, whispering...   │        │
│  └──────────────────────────────────────────┘        │
└──────────────────────────────────────────────────────┘
```

## Architecture

```
Browser (React)  -->  Vite proxy (/api/*)  -->  Express (:3001)  -->  Claude API
```

- **Frontend** — React + TypeScript served by Vite. Handles the CRT terminal UI, typewriter animation, and game state (conversation history).
- **Backend** — Express server with a single `POST /api/story` endpoint. Receives the conversation history, prepends a system prompt that instructs Claude to act as a dungeon master, and returns structured JSON (narrative text + choices).
- **Vite proxy** — During development, Vite forwards `/api` requests to the Express server so both run on the same origin.

### Key Files

```
ai-cyoa/
├── server/
│   ├── index.ts              # Express server — proxies requests to Claude
│   └── systemPrompt.ts       # System prompt that makes Claude a dungeon master
├── src/
│   ├── api.ts                # Frontend fetch wrapper
│   ├── types.ts              # TypeScript interfaces
│   ├── hooks/
│   │   ├── useTypewriter.ts  # Character-by-character text reveal animation
│   │   └── useGameState.ts   # Game state machine (messages, phases, API calls)
│   └── components/
│       ├── Game.tsx           # Main orchestrator — renders screens based on phase
│       ├── TitleScreen.tsx    # Genre selection screen
│       ├── StoryDisplay.tsx   # Story text + choice buttons
│       └── LoadingIndicator.tsx
├── .env                      # ANTHROPIC_API_KEY (not committed)
└── vite.config.ts            # Proxy config for /api -> Express
```

## Tech Stack

- **React 19** + **TypeScript** — Frontend UI
- **Vite 7** — Build tool and dev server
- **Express 5** — Backend HTTP server
- **@anthropic-ai/sdk** — Official Anthropic SDK for calling Claude
- **Claude Haiku 4.5** — AI model (fast, affordable, good at creative writing)
- **VT323** — Google Font replicating a 1980s terminal display

## Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later
- An **Anthropic API key** — get one at [console.anthropic.com](https://console.anthropic.com)

## Setup

### 1. Clone the repo

```bash
git clone <repo-url>
cd ai-cyoa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your API key

Create a `.env` file in the project root:

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Replace `sk-ant-your-key-here` with your actual key from the Anthropic console. This file is gitignored and will not be committed.

### 4. Start the servers

You need two terminals — one for the backend, one for the frontend.

**Terminal 1 — Express server:**
```bash
npm run dev:server
```
You should see: `Server running on http://localhost:3001`

**Terminal 2 — Vite dev server:**
```bash
npm run dev
```
You should see the Vite URL, usually `http://localhost:5173`

Or start both at once:
```bash
npm run dev:all
```

### 5. Play

Open `http://localhost:5173` in your browser. Pick a genre and start adventuring.

- **Click anywhere** during the typewriter animation to skip to the full text
- **Click a numbered choice** to advance the story
- **Click [ESC] NEW GAME** to return to the genre selection screen

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite frontend dev server |
| `npm run dev:server` | Start the Express backend with hot-reload |
| `npm run dev:all` | Start both servers in one command |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## How the AI Works

The Express server sends Claude a **system prompt** that instructs it to:

1. Act as an interactive fiction engine / dungeon master
2. Write in second person ("You step into the cavern...")
3. Keep descriptions vivid but concise (2-4 paragraphs)
4. Present exactly 2-4 meaningfully different choices per turn
5. Track inventory, status, and story continuity
6. Always respond in strict JSON format:

```json
{
  "story": "Narrative text with \\n\\n for paragraph breaks.",
  "choices": [
    { "id": 1, "text": "Open the iron door" },
    { "id": 2, "text": "Investigate the strange noise" },
    { "id": 3, "text": "Search the room for clues" }
  ]
}
```

The **full conversation history** is sent with every request, so Claude remembers everything that happened in the current session. This means it can reference items you picked up, choices you made, and characters you met — just like a human dungeon master would.

## Customization

### Change the AI model

In `server/index.ts`, change the `model` parameter:

```typescript
model: 'claude-sonnet-4-20250514',  // higher quality, slower
model: 'claude-haiku-4-5-20251001', // faster, cheaper (default)
```

### Add new genres

Add entries to the `GENRES` array in `src/components/TitleScreen.tsx`:

```typescript
{
  id: 'western',
  name: 'Wild West',
  description: 'Dusty trails, outlaws, and frontier justice',
  prompt: 'START_GAME wild west adventure. Spaghetti western atmosphere.',
},
```

### Change the color scheme

Edit the CSS custom properties in `src/index.css`:

```css
:root {
  --terminal-green: #ffb000;      /* amber terminal */
  --terminal-green-dim: #cc8d00;
  --terminal-green-dark: #805800;
  --terminal-glow: rgba(255, 176, 0, 0.15);
}
```

### Modify the system prompt

Edit `server/systemPrompt.ts` to change Claude's personality, narrative style, or game mechanics. The prompt is the single biggest lever for game quality.
