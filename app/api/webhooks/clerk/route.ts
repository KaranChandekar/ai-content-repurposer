import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const eventType = payload.type;

  switch (eventType) {
    case "user.created": {
      const { id, email_addresses } = payload.data;
      await prisma.user.upsert({
        where: { id },
        update: {},
        create: {
          id,
          email: email_addresses?.[0]?.email_address,
        },
      });
      break;
    }
    case "user.deleted": {
      const { id } = payload.data;
      await prisma.user.delete({ where: { id } }).catch(() => {});
      break;
    }
  }

  return NextResponse.json({ received: true });
}
