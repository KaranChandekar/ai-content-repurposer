---
name: ai-content-repurposer
description: "Build an AI content repurposer SaaS that transforms one piece of content into multiple formats (tweets, LinkedIn posts, newsletters, slide outlines) with brand voice consistency. Use this skill whenever the user wants to work on the content repurposer project, mentions content transformation, repurposing content, multi-format content, brand voice, SaaS architecture, Stripe integration, or wants to build/extend/debug any part of this application. Also trigger when the user mentions Clerk auth, multi-tenant design, usage limits, or content calendar in the context of this project."
---

# AI Content Repurposer SaaS

## What You're Building

A full SaaS application where users input one piece of content (blog post, video transcript, podcast notes) and the AI generates multiple formats: Twitter/X threads, LinkedIn posts, email newsletters, slide deck outlines, and short-form video scripts — all maintaining a consistent brand voice.

This project demonstrates **SaaS architecture** — auth, database, billing, multi-tenant design — which is what separates portfolio projects from production-grade applications.

## Architecture Overview

```
app/
├── layout.tsx                    # Root with ClerkProvider
├── (marketing)/
│   └── page.tsx                  # Landing page
├── (app)/
│   ├── layout.tsx               # App layout with sidebar
│   ├── dashboard/page.tsx       # User's content hub
│   ├── create/page.tsx          # New repurpose session
│   ├── history/page.tsx         # Past generations
│   ├── settings/page.tsx        # Brand voice + preferences
│   └── billing/page.tsx         # Stripe subscription
├── api/
│   ├── generate/route.ts        # Multi-format generation
│   ├── regenerate/route.ts      # Regenerate single format
│   ├── webhooks/
│   │   └── stripe/route.ts      # Stripe webhook handler
│   └── usage/route.ts           # Track generation usage
├── components/
│   ├── content-input.tsx        # Paste/upload source content
│   ├── format-selector.tsx      # Choose output formats
│   ├── output-grid.tsx          # Side-by-side format previews
│   ├── format-card.tsx          # Individual format output
│   ├── brand-voice-editor.tsx   # Configure tone/style
│   ├── copy-button.tsx          # One-click copy
│   ├── character-count.tsx      # Platform-specific limits
│   └── pricing-table.tsx        # Subscription plans
├── lib/
│   ├── ai.ts                   # AI SDK config
│   ├── schemas.ts              # Zod schemas per format
│   ├── supabase.ts             # DB client
│   ├── stripe.ts               # Stripe helpers
│   └── usage.ts                # Rate limiting / usage tracking
└── types/
    └── index.ts
```

## Tech Stack & Setup

```bash
npx create-next-app@latest content-repurposer --typescript --tailwind --eslint --app
cd content-repurposer

# Core AI
npm install ai @ai-sdk/google zod

# Auth
npm install @clerk/nextjs                  # Free: 10K MAU

# Database
npm install @supabase/supabase-js @supabase/ssr prisma @prisma/client

# Payments (optional but impressive)
npm install stripe @stripe/stripe-js

# UI
npm install framer-motion lucide-react
npx shadcn@latest init
npx shadcn@latest add button card tabs badge textarea select dialog toast switch
```

### Environment Variables

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_key
# Or use DeepSeek (95% cheaper than GPT-4)
# DEEPSEEK_API_KEY=your_key

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_key

NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

STRIPE_SECRET_KEY=your_key       # Optional
STRIPE_WEBHOOK_SECRET=your_key   # Optional
```

## Core Implementation Strategy

### 1. Multi-Format Output Schema

```typescript
// lib/schemas.ts
import { z } from "zod";

export const RepurposedContentSchema = z.object({
  twitterThread: z.object({
    tweets: z.array(z.object({
      text: z.string().max(280),
      hasMedia: z.boolean().describe("Whether this tweet should have an image"),
    })),
    hookTweet: z.string().max(280).describe("The attention-grabbing first tweet"),
  }),

  linkedinPost: z.object({
    text: z.string().max(3000),
    headline: z.string().max(150),
    hashtags: z.array(z.string()),
    callToAction: z.string(),
  }),

  emailNewsletter: z.object({
    subject: z.string().max(60),
    preheader: z.string().max(100),
    sections: z.array(z.object({
      heading: z.string(),
      body: z.string(),
    })),
    callToAction: z.object({ text: z.string(), description: z.string() }),
  }),

  slideOutline: z.object({
    title: z.string(),
    slides: z.array(z.object({
      title: z.string(),
      bulletPoints: z.array(z.string()),
      speakerNotes: z.string(),
    })),
  }),

  videoScript: z.object({
    hook: z.string().describe("First 3 seconds to capture attention"),
    sections: z.array(z.object({
      timestamp: z.string(),
      narration: z.string(),
      visualDirection: z.string(),
    })),
    callToAction: z.string(),
    estimatedDuration: z.string(),
  }),
});
```

### 2. Brand Voice Configuration

Let users define their brand voice once, then apply it to all generated content.

```typescript
// Brand voice settings (stored in Supabase per user)
interface BrandVoice {
  tone: "professional" | "casual" | "witty" | "authoritative" | "friendly";
  audience: string;        // "startup founders", "enterprise CTOs", etc.
  keywords: string[];      // Brand-specific terms to include
  avoidWords: string[];    // Words to never use
  examples: string[];      // Sample content in the user's voice
}
```

### 3. Generation Endpoint

```typescript
// app/api/generate/route.ts
import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { RepurposedContentSchema } from "@/lib/schemas";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  // Check usage limits
  const usage = await checkUsage(userId);
  if (usage.remaining <= 0) {
    return Response.json({ error: "Usage limit reached" }, { status: 429 });
  }

  const { content, brandVoice, formats } = await req.json();

  const { object } = await generateObject({
    model: google("gemini-2.5-flash"),
    schema: RepurposedContentSchema,
    prompt: `Transform this content into multiple formats.

Source content:
${content}

Brand voice: ${brandVoice.tone}, targeting ${brandVoice.audience}
Keywords to include: ${brandVoice.keywords.join(", ")}
Words to avoid: ${brandVoice.avoidWords.join(", ")}

Requested formats: ${formats.join(", ")}

Guidelines:
- Each format should be optimized for its platform
- Twitter: punchy, thread-worthy, use hooks
- LinkedIn: professional, value-driven, use line breaks for readability
- Email: scannable, clear CTA, compelling subject line
- Slides: visual-first, minimal text, strong titles
- Video: attention-grabbing hook, clear structure, visual directions`,
  });

  await incrementUsage(userId);
  return Response.json(object);
}
```

### 4. Side-by-Side Output Preview

```typescript
// components/output-grid.tsx
"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Twitter, Linkedin, Mail, Presentation, Video } from "lucide-react";

export function OutputGrid({ content }) {
  const formats = [
    { key: "twitterThread", label: "Twitter", icon: Twitter },
    { key: "linkedinPost", label: "LinkedIn", icon: Linkedin },
    { key: "emailNewsletter", label: "Email", icon: Mail },
    { key: "slideOutline", label: "Slides", icon: Presentation },
    { key: "videoScript", label: "Video", icon: Video },
  ];

  return (
    <Tabs defaultValue="twitterThread">
      <TabsList>
        {formats.map(f => (
          <TabsTrigger key={f.key} value={f.key}>
            <f.icon className="w-4 h-4 mr-2" /> {f.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {formats.map(f => (
        <TabsContent key={f.key} value={f.key}>
          <FormatCard format={f.key} data={content[f.key]} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
```

## Implementation Phases

### Phase 1: Core Generation (Week 1)
- Content input (paste text or upload file)
- Format selection checkboxes
- AI generation endpoint with structured output
- Tabbed output preview
- Copy-to-clipboard for each format
- Character count indicators per platform

### Phase 2: SaaS Features (Week 2)
- Clerk auth (sign up, sign in, user profile)
- Supabase database for saving generations
- Brand voice settings per user
- Generation history with search
- Regenerate individual sections
- Usage tracking (generations per day/month)

### Phase 3: Billing & Polish (Week 3)
- Stripe subscription integration (free/pro/team)
- Usage-based limits per plan
- Landing page with pricing table
- Share generated content via URL
- Dark mode
- Mobile responsive design

## Database Schema (Prisma)

```prisma
model User {
  id          String       @id // Clerk user ID
  brandVoice  Json?
  plan        String       @default("free")
  generations Generation[]
}

model Generation {
  id         String   @id @default(cuid())
  userId     String
  user       User     @relation(fields: [userId], references: [id])
  input      String   @db.Text
  output     Json
  formats    String[]
  createdAt  DateTime @default(now())
}
```

## Free Resources

| Resource | Purpose | Free Tier |
|----------|---------|-----------|
| Google Gemini API | Content generation | ~1M tokens/day |
| DeepSeek (alt) | Cheaper generation | $8.40 free credits |
| Clerk | Authentication | 10K MAU free |
| Supabase | Database + storage | 500MB DB |
| Stripe | Payments | Test mode free |
| Vercel | Hosting | 100GB bandwidth |

## Resume Talking Points

- **Full SaaS architecture**: Auth, database, billing, multi-tenant — shows you can build production systems.
- **Structured AI outputs**: Zod schema ensures every generated format meets platform constraints (280 chars for tweets, etc.).
- **Usage-based rate limiting**: Production concern most portfolio projects ignore.
- **Stripe integration**: Subscription billing shows commercial awareness rare among frontend devs.
