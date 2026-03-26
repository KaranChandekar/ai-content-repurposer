import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { auth } from "@clerk/nextjs/server";
import { getModel, buildPrompt } from "@/lib/ai";
import { RepurposedContentSchema } from "@/lib/schemas";
import { checkUsage, incrementUsage } from "@/lib/usage";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { content, formats, brandVoice } = await req.json();

    if (!content || !formats?.length) {
      return NextResponse.json(
        { error: "Content and at least one format are required" },
        { status: 400 },
      );
    }

    const usage = await checkUsage(userId);
    if (usage.remaining <= 0) {
      return NextResponse.json(
        { error: "Monthly generation limit reached. Upgrade your plan for more." },
        { status: 429 },
      );
    }

    if (formats.length > usage.formatsPerGeneration) {
      return NextResponse.json(
        { error: `Your plan allows up to ${usage.formatsPerGeneration} formats per generation.` },
        { status: 403 },
      );
    }

    // Get user's brand voice from DB if not provided
    let voice = brandVoice;
    if (!voice) {
      const user = await prisma.user.findUnique({ where: { id: userId } });
      voice = user?.brandVoice as typeof brandVoice;
    }

    const prompt = buildPrompt(content, voice, formats);

    const { object } = await generateObject({
      model: getModel(),
      schema: RepurposedContentSchema,
      prompt,
    });

    await incrementUsage(userId, content, object, formats);

    return NextResponse.json(object);
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 },
    );
  }
}
