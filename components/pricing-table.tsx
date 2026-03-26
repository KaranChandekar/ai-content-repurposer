"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Free",
    price: 0,
    description: "Get started with content repurposing",
    features: [
      "10 generations per month",
      "Up to 3 formats per generation",
      "Basic brand voice",
      "7-day history",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: 19,
    description: "For content creators and marketers",
    features: [
      "100 generations per month",
      "All 5 formats",
      "Advanced brand voice",
      "Unlimited history",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Team",
    price: 49,
    description: "For teams and agencies",
    features: [
      "500 generations per month",
      "All 5 formats",
      "Team brand voice profiles",
      "Unlimited history",
      "Priority support",
      "API access",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

interface PricingTableProps {
  currentPlan?: string;
  onSelectPlan?: (plan: string) => void;
}

export function PricingTable({ currentPlan, onSelectPlan }: PricingTableProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((plan) => {
        const isCurrent = currentPlan === plan.name.toLowerCase();
        return (
          <Card
            key={plan.name}
            className={cn(
              "relative",
              plan.popular && "border-primary shadow-lg",
            )}
          >
            {plan.popular && (
              <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                Most Popular
              </Badge>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-2">
                <span className="text-3xl font-bold">${plan.price}</span>
                {plan.price > 0 && <span className="text-muted-foreground">/month</span>}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.popular ? "default" : "outline"}
                disabled={isCurrent}
                onClick={() => onSelectPlan?.(plan.name.toLowerCase())}
              >
                {isCurrent ? "Current Plan" : plan.cta}
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
