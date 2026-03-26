"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "./copy-button";
import { CharacterCount } from "./character-count";
import { RefreshCw } from "lucide-react";
import type { TwitterThread, LinkedinPost, EmailNewsletter, SlideOutline, VideoScript } from "@/types";

interface FormatCardProps {
  format: string;
  data: TwitterThread | LinkedinPost | EmailNewsletter | SlideOutline | VideoScript;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function FormatCard({ format, data, onRegenerate, isRegenerating }: FormatCardProps) {
  function getPlainText(): string {
    switch (format) {
      case "twitterThread": {
        const d = data as TwitterThread;
        return d.tweets.map((t, i) => `${i + 1}/ ${t.text}`).join("\n\n");
      }
      case "linkedinPost": {
        const d = data as LinkedinPost;
        return `${d.headline}\n\n${d.text}\n\n${d.hashtags.map((h) => `#${h}`).join(" ")}\n\n${d.callToAction}`;
      }
      case "emailNewsletter": {
        const d = data as EmailNewsletter;
        return `Subject: ${d.subject}\n\n${d.sections.map((s) => `## ${s.heading}\n${s.body}`).join("\n\n")}\n\n${d.callToAction.text}: ${d.callToAction.description}`;
      }
      case "slideOutline": {
        const d = data as SlideOutline;
        return `# ${d.title}\n\n${d.slides.map((s, i) => `## Slide ${i + 1}: ${s.title}\n${s.bulletPoints.map((b) => `- ${b}`).join("\n")}\n\nNotes: ${s.speakerNotes}`).join("\n\n")}`;
      }
      case "videoScript": {
        const d = data as VideoScript;
        return `Hook: ${d.hook}\n\n${d.sections.map((s) => `[${s.timestamp}]\n${s.narration}\nVisual: ${s.visualDirection}`).join("\n\n")}\n\nCTA: ${d.callToAction}\nDuration: ${d.estimatedDuration}`;
      }
      default:
        return JSON.stringify(data, null, 2);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base">{formatLabel(format)}</CardTitle>
        <div className="flex items-center gap-2">
          <CopyButton text={getPlainText()} />
          {onRegenerate && (
            <Button variant="ghost" size="sm" onClick={onRegenerate} disabled={isRegenerating}>
              <RefreshCw className={`mr-1 h-3 w-3 ${isRegenerating ? "animate-spin" : ""}`} />
              Regenerate
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>{renderContent(format, data)}</CardContent>
    </Card>
  );
}

function formatLabel(format: string): string {
  const labels: Record<string, string> = {
    twitterThread: "Twitter/X Thread",
    linkedinPost: "LinkedIn Post",
    emailNewsletter: "Email Newsletter",
    slideOutline: "Slide Deck Outline",
    videoScript: "Video Script",
  };
  return labels[format] ?? format;
}

function renderContent(format: string, data: any) {
  switch (format) {
    case "twitterThread":
      return <TwitterThreadView data={data} />;
    case "linkedinPost":
      return <LinkedinPostView data={data} />;
    case "emailNewsletter":
      return <EmailNewsletterView data={data} />;
    case "slideOutline":
      return <SlideOutlineView data={data} />;
    case "videoScript":
      return <VideoScriptView data={data} />;
    default:
      return <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>;
  }
}

function TwitterThreadView({ data }: { data: TwitterThread }) {
  return (
    <div className="space-y-3">
      {data.tweets.map((tweet, i) => (
        <div key={i} className="rounded-lg border p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm whitespace-pre-wrap">{tweet.text}</p>
            <span className="shrink-0 text-xs text-muted-foreground">{i + 1}/{data.tweets.length}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <CharacterCount current={tweet.text.length} max={280} />
            {tweet.hasMedia && (
              <span className="text-xs text-muted-foreground">📷 Image suggested</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function LinkedinPostView({ data }: { data: LinkedinPost }) {
  return (
    <div className="space-y-3">
      <h4 className="font-semibold">{data.headline}</h4>
      <p className="text-sm whitespace-pre-wrap">{data.text}</p>
      <div className="flex flex-wrap gap-1">
        {data.hashtags.map((tag) => (
          <span key={tag} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">#{tag}</span>
        ))}
      </div>
      <p className="text-sm font-medium text-primary">{data.callToAction}</p>
      <CharacterCount current={data.text.length} max={3000} />
    </div>
  );
}

function EmailNewsletterView({ data }: { data: EmailNewsletter }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-muted p-3">
        <p className="text-xs text-muted-foreground">Subject Line</p>
        <p className="font-medium">{data.subject}</p>
        <p className="text-xs text-muted-foreground mt-1">Preview: {data.preheader}</p>
      </div>
      {data.sections.map((section, i) => (
        <div key={i}>
          <h4 className="font-semibold text-sm">{section.heading}</h4>
          <p className="text-sm mt-1 whitespace-pre-wrap">{section.body}</p>
        </div>
      ))}
      <div className="rounded-lg border-2 border-primary/20 p-3 text-center">
        <p className="font-medium text-primary">{data.callToAction.text}</p>
        <p className="text-xs text-muted-foreground mt-1">{data.callToAction.description}</p>
      </div>
    </div>
  );
}

function SlideOutlineView({ data }: { data: SlideOutline }) {
  return (
    <div className="space-y-4">
      <h4 className="font-semibold">{data.title}</h4>
      {data.slides.map((slide, i) => (
        <div key={i} className="rounded-lg border p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{i + 1}</span>
            <h5 className="font-medium text-sm">{slide.title}</h5>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {slide.bulletPoints.map((point, j) => (
              <li key={j}>{point}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs italic text-muted-foreground">🎤 {slide.speakerNotes}</p>
        </div>
      ))}
    </div>
  );
}

function VideoScriptView({ data }: { data: VideoScript }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
        <p className="text-xs font-medium text-primary">HOOK (First 3 seconds)</p>
        <p className="text-sm mt-1">{data.hook}</p>
      </div>
      {data.sections.map((section, i) => (
        <div key={i} className="rounded-lg border p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">{section.timestamp}</span>
          </div>
          <p className="text-sm">{section.narration}</p>
          <p className="mt-1 text-xs text-muted-foreground">🎬 {section.visualDirection}</p>
        </div>
      ))}
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">CTA: {data.callToAction}</span>
        <span className="text-muted-foreground">⏱ {data.estimatedDuration}</span>
      </div>
    </div>
  );
}
