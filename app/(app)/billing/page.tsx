"use client";

import { PricingTable } from "@/components/pricing-table";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function BillingPage() {
  const [plan, setPlan] = useState<string>("free");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => r.json())
      .then((data) => setPlan(data.plan ?? "free"))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleSelectPlan(planName: string) {
    if (planName === "free" || planName === plan) return;
    // In production, this would create a Stripe checkout session
    // For now, show a message
    alert(`Stripe checkout would open for the ${planName} plan. Configure your Stripe keys to enable billing.`);
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Billing</h2>
        <p className="text-muted-foreground">Manage your subscription and billing.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Plan</CardTitle>
          <CardDescription>
            You are currently on the <span className="font-semibold capitalize">{plan}</span> plan.
          </CardDescription>
        </CardHeader>
      </Card>

      <PricingTable currentPlan={plan} onSelectPlan={handleSelectPlan} />
    </div>
  );
}
