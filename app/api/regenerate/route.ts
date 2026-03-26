import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { auth } from "@clerk/nextjs/server";
import { getModel } from "@/lib/ai";
import {
  TwitterThreadSchema,
  LinkedinPostSchema,
  EmailNewsletterSchema,
  SlideOutlineSchema,
  VideoScriptSchema,
} from "@/lib/schemas";

const FORMAT_SCHEMAS = {
  twitterThread: TwitterThreadSchema,
  linkedinPost: LinkedinPostSchema,
  emailNewsletter: EmailNewsletterSchema,
  slideOutline: SlideOutlineSchema,
  videoScript: VideoScriptSchema,
} as const;

const FORMAT_INSTRUCTIONS: Record<string, string> = {
  twitterThread: "Create a Twitter/X thread. Each tweet must be under 280 characters. Start with an attention-grabbing hook tweet.",
  linkedinPost: "Create a LinkedIn post. Professional tone, use line breaks for readability. Max 3000 characters. Include relevant hashtags.",
  emailNewsletter: "Create an email newsletter. Scannable format, compelling subject line (max 60 chars), clear call-to-action.",
  slideOutline: "Create a slide deck outline. Visual-first approach, minimal text per slide, strong titles, include speaker notes.",
  videoScript: "Create a short-form video script. Hook in first 3 seconds, clear structure, include visual directions and timestamps.",
};

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { content, format, brandVoice } = await req.json();

    if (!content || !format) {
      return NextResponse.json(
        { error: "Content and format are required" },
        { status: 400 },
      );
    }

    const schema = FORMAT_SCHEMAS[format as keyof typeof FORMAT_SCHEMAS];
    if (!schema) {
      return NextResponse.json({ error: "Invalid format" }, { status: 400 });
    }

    const brandInstructions = brandVoice
      ? `\nBrand voice: ${brandVoice.tone}, targeting ${brandVoice.audience}`
      : "";

    const { object } = await generateObject({
      model: getModel(),
      schema,
      prompt: `${FORMAT_INSTRUCTIONS[format]}${brandInstructions}\n\nSource content:\n${content}`,
    });

    return NextResponse.json({ [format]: object });
  } catch (error) {
    console.error("Regeneration error:", error);
    return NextResponse.json(
      { error: "Failed to regenerate. Please try again." },
      { status: 500 },
    );
  }
}
