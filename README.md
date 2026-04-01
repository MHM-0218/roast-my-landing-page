# 🔥 Roast My Landing Page

> Paste your headline, subheadline, and CTA. Get a witty, savage, and actually useful AI roast of your copy — in seconds.

A polished MVP micro-site built with Next.js, TypeScript, and Tailwind CSS. Launch-ready on Vercel.

---

## Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

That's it. No environment variables needed for the mock version.

---

## Deploy to Vercel

```bash
# Option A: Vercel CLI
npm i -g vercel
vercel

# Option B: Push to GitHub, then import at vercel.com/new
# Set Framework: Next.js — everything else is auto-detected.
```

No environment variables required for the mocked version.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── page.tsx            # Main page (state hub)
│   ├── globals.css         # Global styles + animations
│   └── api/roast/route.ts  # POST /api/roast endpoint
├── components/
│   ├── Hero.tsx            # Hero section
│   ├── HowItWorks.tsx      # 3-step explainer
│   ├── InputForm.tsx       # Form with loading states
│   ├── ResultCard.tsx      # Score + roast output
│   ├── FAQ.tsx             # Accordion FAQ
│   └── Footer.tsx          # Footer
└── lib/
    ├── types.ts            # Shared TypeScript types
    └── mockRoast.ts        # Mock roast generator + demo data
```

---

## Plugging In Real AI

The mock logic lives in two places:

### 1. `src/lib/mockRoast.ts`
Replace `generateMockRoast()` with a real AI call.

### 2. `src/app/api/roast/route.ts`
This is your API handler. Swap the mock call for real AI:

**OpenAI example:**
```ts
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const completion = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [
    {
      role: "system",
      content: `You are a brutally honest copywriter. Given a landing page's headline, subheadline, and CTA, return a JSON object with:
- score (0-100, lower = worse)
- scoreLabel (string)
- scoreLabelColor (tailwind text class)
- roastLines (array of 3 funny but useful roast strings)
- improvements (array of 3 actionable tips)
- rewrittenHeadline (string)
- rewrittenCTA (string)`,
    },
    {
      role: "user",
      content: JSON.stringify(body),
    },
  ],
  response_format: { type: "json_object" },
});

const result = JSON.parse(completion.choices[0].message.content!);
```

**Anthropic Claude example:**
```ts
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const message = await client.messages.create({
  model: "claude-opus-4-6",
  max_tokens: 1024,
  messages: [{
    role: "user",
    content: `Roast this landing page copy and return JSON: ${JSON.stringify(body)}`
  }]
});
```

Add your API key to `.env.local`:
```
OPENAI_API_KEY=sk-...
# or
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Deployment | Vercel |
| AI (mock) | Static variants in `mockRoast.ts` |

---

Built with 🔥 by an indie hacker.
