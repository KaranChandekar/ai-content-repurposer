import { google } from "@ai-sdk/google";

export function getModel() {
  return google("gemini-2.5-flash");
}

export function buildPrompt(content: string, brandVoice: { tone: string; audience: string; keywords: string[]; avoidWords: string[] } | null, formats: string[]) {
  const brandInstructions = brandVoice
    ? `\nBrand voice: ${brandVoice.tone}, targeting ${brandVoice.audience}
Keywords to include: ${brandVoice.keywords.join(", ")}
Words to avoid: ${brandVoice.avoidWords.join(", ")}`
    : "";

  return `Transform the following content into multiple platform-optimized formats.

Source content:
${content}
${brandInstructions}

Generate ONLY the following formats: ${formats.join(", ")}

For any format NOT in the list above, do NOT generate it (leave it out).

Guidelines:
- Twitter/X: Punchy, thread-worthy, use hooks. Each tweet must be under 280 characters.
- LinkedIn: Professional, value-driven, use line breaks for readability. Max 3000 chars.
- Email Newsletter: Scannable, clear CTA, compelling subject line (max 60 chars).
- Slides: Visual-first, minimal text per slide, strong titles.
- Video Script: Attention-grabbing hook in first 3 seconds, clear structure, include visual directions.

Maintain consistent messaging across all formats while optimizing for each platform's unique audience and conventions.`;
}
