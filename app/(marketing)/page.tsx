import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Zap, Shield, BarChart3, MessageSquareText, Briefcase, Mail, Presentation, Video, ArrowRight } from "lucide-react";

const FORMATS = [
  { icon: MessageSquareText, label: "Twitter/X Threads", description: "Punchy, hook-driven threads optimized for engagement" },
  { icon: Briefcase, label: "LinkedIn Posts", description: "Professional content with strategic hashtags" },
  { icon: Mail, label: "Email Newsletters", description: "Scannable sections with compelling subject lines" },
  { icon: Presentation, label: "Slide Decks", description: "Visual-first outlines with speaker notes" },
  { icon: Video, label: "Video Scripts", description: "Short-form scripts with visual directions" },
];

const FEATURES = [
  { icon: Sparkles, title: "AI-Powered", description: "Powered by Google Gemini for high-quality, platform-optimized content" },
  { icon: Zap, title: "Instant Generation", description: "Transform one piece of content into 5 formats in seconds" },
  { icon: Shield, title: "Brand Consistent", description: "Configure your brand voice once, apply it everywhere" },
  { icon: BarChart3, title: "Usage Tracking", description: "Monitor your generations and manage your subscription" },
];

const PLANS = [
  {
    name: "Free",
    price: 0,
    description: "Get started with content repurposing",
    features: ["10 generations/month", "Up to 3 formats", "Basic brand voice", "7-day history"],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    price: 19,
    description: "For content creators and marketers",
    features: ["100 generations/month", "All 5 formats", "Advanced brand voice", "Unlimited history", "Priority support"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Team",
    price: 49,
    description: "For teams and agencies",
    features: ["500 generations/month", "All 5 formats", "Team brand profiles", "Unlimited history", "Priority support", "API access"],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold">Repurpose AI</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#formats" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Formats</a>
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/sign-in">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <Badge variant="secondary" className="mb-4">
          Powered by Google Gemini AI
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          One Piece of Content.
          <br />
          <span className="text-primary">Five Platform-Ready Formats.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Stop manually rewriting content for every platform. Paste your blog post, article, or transcript and instantly get Twitter threads, LinkedIn posts, newsletters, slide decks, and video scripts — all in your brand voice.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/sign-up">
              Start Free <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#formats">See Formats</Link>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Free tier includes 10 generations/month. No credit card required.
        </p>
      </section>

      {/* Formats */}
      <section id="formats" className="border-t bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">5 Formats, One Click</h2>
            <p className="mt-2 text-muted-foreground">Each format is optimized for its platform's unique audience and constraints.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FORMATS.map(({ icon: Icon, label, description }) => (
              <Card key={label}>
                <CardHeader>
                  <Icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">{label}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Built for Content Creators</h2>
            <p className="mt-2 text-muted-foreground">Everything you need to repurpose content at scale.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Simple, Transparent Pricing</h2>
            <p className="mt-2 text-muted-foreground">Start free, upgrade when you need more.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <Card key={plan.name} className={plan.popular ? "relative border-primary shadow-lg" : ""}>
                {plan.popular && (
                  <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">Most Popular</Badge>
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
                  <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                    <Link href="/sign-up">{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">Repurpose AI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Repurpose AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
