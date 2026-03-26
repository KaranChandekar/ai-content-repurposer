import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { checkUsage } from "@/lib/usage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const { userId } = await auth();

  let usage = { used: 0, limit: 10, remaining: 10, plan: "free", formatsPerGeneration: 3 };
  let recentGenerations: any[] = [];

  if (userId) {
    try {
      // Ensure user exists
      await prisma.user.upsert({
        where: { id: userId },
        update: {},
        create: { id: userId },
      });

      usage = await checkUsage(userId);
      recentGenerations = await prisma.generation.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
      });
    } catch {
      // DB not connected yet — show defaults
    }
  }

  const usagePercentage = usage.limit > 0 ? (usage.used / usage.limit) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <p className="text-muted-foreground">Your content repurposing hub</p>
        </div>
        <Button asChild>
          <Link href="/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Generation
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Generations This Month</CardDescription>
            <CardTitle className="text-3xl">{usage.used}/{usage.limit}</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={usagePercentage} className="h-2" />
            <p className="mt-2 text-xs text-muted-foreground">{usage.remaining} remaining</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Plan</CardDescription>
            <CardTitle className="text-3xl capitalize">{usage.plan}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Up to {usage.formatsPerGeneration} formats per generation
            </p>
            {usage.plan === "free" && (
              <Button variant="link" size="sm" className="mt-1 h-auto p-0" asChild>
                <Link href="/billing">Upgrade for more →</Link>
              </Button>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Quick Actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start" asChild>
              <Link href="/create"><Sparkles className="mr-2 h-4 w-4" />Repurpose Content</Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start" asChild>
              <Link href="/settings">Configure Brand Voice</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Generations</CardTitle>
            {recentGenerations.length > 0 && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/history">View All <ArrowRight className="ml-1 h-3 w-3" /></Link>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {recentGenerations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Sparkles className="mb-3 h-8 w-8 text-muted-foreground" />
              <p className="font-medium">No generations yet</p>
              <p className="text-sm text-muted-foreground mb-4">
                Create your first repurposed content to see it here.
              </p>
              <Button asChild>
                <Link href="/create">Get Started</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentGenerations.map((gen) => (
                <div key={gen.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {gen.input.substring(0, 80)}...
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      {gen.formats.map((f: string) => (
                        <Badge key={f} variant="secondary" className="text-xs">{f}</Badge>
                      ))}
                    </div>
                  </div>
                  <span className="ml-4 shrink-0 text-xs text-muted-foreground">
                    {new Date(gen.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
