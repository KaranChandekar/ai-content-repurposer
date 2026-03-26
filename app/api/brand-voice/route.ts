import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { BrandVoiceSchema } from "@/lib/schemas";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    return NextResponse.json(user?.brandVoice ?? null);
  } catch (error) {
    console.error("Brand voice fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch brand voice" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = BrandVoiceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid brand voice data" }, { status: 400 });
    }

    await prisma.user.upsert({
      where: { id: userId },
      update: { brandVoice: parsed.data as any },
      create: { id: userId, brandVoice: parsed.data as any },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Brand voice update error:", error);
    return NextResponse.json({ error: "Failed to update brand voice" }, { status: 500 });
  }
}
