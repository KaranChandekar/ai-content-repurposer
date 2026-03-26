"use client";

import { cn } from "@/lib/utils";
import type { ContentFormat } from "@/types";
import { MessageSquareText, Briefcase, Mail, Presentation, Video } from "lucide-react";

const FORMATS: { key: ContentFormat; label: string; description: string; icon: React.ElementType }[] = [
  { key: "twitterThread", label: "Twitter/X Thread", description: "Multi-tweet thread with hook", icon: MessageSquareText },
  { key: "linkedinPost", label: "LinkedIn Post", description: "Professional post with hashtags", icon: Briefcase },
  { key: "emailNewsletter", label: "Email Newsletter", description: "Sections with subject line", icon: Mail },
  { key: "slideOutline", label: "Slide Deck", description: "Presentation outline with notes", icon: Presentation },
  { key: "videoScript", label: "Video Script", description: "Short-form script with visuals", icon: Video },
];

interface FormatSelectorProps {
  selected: ContentFormat[];
  onChange: (formats: ContentFormat[]) => void;
  maxFormats?: number;
  disabled?: boolean;
}

export function FormatSelector({ selected, onChange, maxFormats = 5, disabled }: FormatSelectorProps) {
  function toggle(format: ContentFormat) {
    if (disabled) return;
    if (selected.includes(format)) {
      onChange(selected.filter((f) => f !== format));
    } else if (selected.length < maxFormats) {
      onChange([...selected, format]);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Output Formats</span>
        <span className="text-xs text-muted-foreground">
          {selected.length}/{maxFormats} selected
        </span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {FORMATS.map(({ key, label, description, icon: Icon }) => {
          const isSelected = selected.includes(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggle(key)}
              disabled={disabled}
              className={cn(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50",
                disabled && "opacity-50 cursor-not-allowed",
              )}
            >
              <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", isSelected ? "text-primary" : "text-muted-foreground")} />
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
