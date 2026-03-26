"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormatCard } from "./format-card";
import { MessageSquareText, Briefcase, Mail, Presentation, Video } from "lucide-react";
import type { ContentFormat, RepurposedContent } from "@/types";

const FORMAT_META: { key: ContentFormat; label: string; icon: React.ElementType }[] = [
  { key: "twitterThread", label: "Twitter", icon: MessageSquareText },
  { key: "linkedinPost", label: "LinkedIn", icon: Briefcase },
  { key: "emailNewsletter", label: "Email", icon: Mail },
  { key: "slideOutline", label: "Slides", icon: Presentation },
  { key: "videoScript", label: "Video", icon: Video },
];

interface OutputGridProps {
  content: RepurposedContent;
  sourceContent: string;
  onRegenerate?: (format: ContentFormat) => void;
  regeneratingFormat?: ContentFormat | null;
}

export function OutputGrid({ content, sourceContent, onRegenerate, regeneratingFormat }: OutputGridProps) {
  const availableFormats = FORMAT_META.filter(
    (f) => content[f.key] !== undefined,
  );

  if (availableFormats.length === 0) return null;

  return (
    <Tabs defaultValue={availableFormats[0].key} className="w-full">
      <TabsList className="w-full justify-start overflow-x-auto">
        {availableFormats.map(({ key, label, icon: Icon }) => (
          <TabsTrigger key={key} value={key} className="gap-1.5">
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {availableFormats.map(({ key }) => (
        <TabsContent key={key} value={key} className="mt-4">
          <FormatCard
            format={key}
            data={content[key]!}
            onRegenerate={onRegenerate ? () => onRegenerate(key) : undefined}
            isRegenerating={regeneratingFormat === key}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
}
