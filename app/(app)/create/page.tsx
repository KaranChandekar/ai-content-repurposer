"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ContentInput } from "@/components/content-input";
import { FormatSelector } from "@/components/format-selector";
import { OutputGrid } from "@/components/output-grid";
import { Loader2, Sparkles } from "lucide-react";
import type { ContentFormat, RepurposedContent } from "@/types";
import { toast } from "sonner";

export default function CreatePage() {
  const [content, setContent] = useState("");
  const [formats, setFormats] = useState<ContentFormat[]>(["twitterThread", "linkedinPost"]);
  const [output, setOutput] = useState<RepurposedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [regeneratingFormat, setRegeneratingFormat] = useState<ContentFormat | null>(null);

  async function handleGenerate() {
    if (!content.trim()) {
      toast.error("Please enter some content to repurpose.");
      return;
    }
    if (formats.length === 0) {
      toast.error("Please select at least one output format.");
      return;
    }

    setLoading(true);
    setOutput(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, formats }),
      });

      if (!res.ok) {
        const err = await res.json();
        toast.error(err.error || "Generation failed. Please try again.");
        return;
      }

      const data = await res.json();
      setOutput(data);
      toast.success("Content generated successfully!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegenerate(format: ContentFormat) {
    setRegeneratingFormat(format);
    try {
      const res = await fetch("/api/regenerate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, format }),
      });

      if (!res.ok) {
        toast.error("Regeneration failed. Please try again.");
        return;
      }

      const data = await res.json();
      setOutput((prev) => (prev ? { ...prev, ...data } : data));
      toast.success(`${format} regenerated!`);
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setRegeneratingFormat(null);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Repurpose Content</h2>
        <p className="text-muted-foreground">
          Paste your content below and select the formats you want to generate.
        </p>
      </div>

      <ContentInput value={content} onChange={setContent} disabled={loading} />
      <FormatSelector selected={formats} onChange={setFormats} disabled={loading} />

      <Button
        onClick={handleGenerate}
        disabled={loading || !content.trim() || formats.length === 0}
        size="lg"
        className="w-full"
      >
        {loading ? (
          <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
        ) : (
          <><Sparkles className="mr-2 h-4 w-4" /> Generate {formats.length} Format{formats.length !== 1 ? "s" : ""}</>
        )}
      </Button>

      {output && (
        <OutputGrid
          content={output}
          sourceContent={content}
          onRegenerate={handleRegenerate}
          regeneratingFormat={regeneratingFormat}
        />
      )}
    </div>
  );
}
