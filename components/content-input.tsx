"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface ContentInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function ContentInput({ value, onChange, disabled }: ContentInputProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor="content-input">Source Content</Label>
        <span className="text-xs text-muted-foreground">
          {value.length.toLocaleString()} characters
        </span>
      </div>
      <Textarea
        id="content-input"
        placeholder="Paste your blog post, article, video transcript, podcast notes, or any content you want to repurpose..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="min-h-[200px] resize-y"
      />
      <p className="text-xs text-muted-foreground">
        Tip: Longer, more detailed content produces better results across all formats.
      </p>
    </div>
  );
}
