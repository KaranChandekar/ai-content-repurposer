import { prisma } from "./prisma";
import { PLAN_LIMITS } from "@/types";

export async function checkUsage(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      _count: {
        select: {
          generations: {
            where: {
              createdAt: {
                gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
              },
            },
          },
        },
      },
    },
  });

  const plan = user?.plan ?? "free";
  const limits = PLAN_LIMITS[plan];
  const used = user?._count?.generations ?? 0;

  return {
    used,
    limit: limits.generationsPerMonth,
    remaining: limits.generationsPerMonth - used,
    plan,
    formatsPerGeneration: limits.formatsPerGeneration,
  };
}

export async function incrementUsage(userId: string, input: string, output: object, formats: string[]) {
  await prisma.generation.create({
    data: {
      userId,
      input,
      output: output as any,
      formats,
    },
  });
}
