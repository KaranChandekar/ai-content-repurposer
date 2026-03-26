"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Save, Loader2 } from "lucide-react";
import type { BrandTone } from "@/types";

interface BrandVoiceEditorProps {
  onSave?: () => void;
}

export function BrandVoiceEditor({ onSave }: BrandVoiceEditorProps) {
  const [tone, setTone] = useState<BrandTone>("professional");
  const [audience, setAudience] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [avoidWords, setAvoidWords] = useState<string[]>([]);
  const [examples, setExamples] = useState<string[]>([""]);
  const [keywordInput, setKeywordInput] = useState("");
  const [avoidInput, setAvoidInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/brand-voice")
      .then((r) => r.json())
      .then((data) => {
        if (data) {
          setTone(data.tone ?? "professional");
          setAudience(data.audience ?? "");
          setKeywords(data.keywords ?? []);
          setAvoidWords(data.avoidWords ?? []);
          setExamples(data.examples?.length ? data.examples : [""]);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await fetch("/api/brand-voice", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tone,
          audience,
          keywords,
          avoidWords,
          examples: examples.filter(Boolean),
        }),
      });
      onSave?.();
    } finally {
      setSaving(false);
    }
  }

  function addTag(type: "keywords" | "avoid") {
    const input = type === "keywords" ? keywordInput : avoidInput;
    const setter = type === "keywords" ? setKeywords : setAvoidWords;
    const inputSetter = type === "keywords" ? setKeywordInput : setAvoidInput;
    const current = type === "keywords" ? keywords : avoidWords;

    if (input.trim() && !current.includes(input.trim())) {
      setter([...current, input.trim()]);
      inputSetter("");
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Brand Voice</CardTitle>
        <CardDescription>
          Configure your brand voice to maintain consistency across all generated content.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Tone</Label>
            <Select value={tone} onValueChange={(v) => setTone(v as BrandTone)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="witty">Witty</SelectItem>
                <SelectItem value="authoritative">Authoritative</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Target Audience</Label>
            <Input
              placeholder="e.g., startup founders, enterprise CTOs"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Keywords to Include</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Add a keyword"
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag("keywords"))}
            />
            <Button type="button" variant="secondary" onClick={() => addTag("keywords")}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-1">
            {keywords.map((kw) => (
              <Badge key={kw} variant="secondary" className="gap-1">
                {kw}
                <button onClick={() => setKeywords(keywords.filter((k) => k !== kw))}><X className="h-3 w-3" /></button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Words to Avoid</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Add a word to avoid"
              value={avoidInput}
              onChange={(e) => setAvoidInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag("avoid"))}
            />
            <Button type="button" variant="secondary" onClick={() => addTag("avoid")}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-1">
            {avoidWords.map((w) => (
              <Badge key={w} variant="outline" className="gap-1">
                {w}
                <button onClick={() => setAvoidWords(avoidWords.filter((x) => x !== w))}><X className="h-3 w-3" /></button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Example Content (in your voice)</Label>
          {examples.map((ex, i) => (
            <Textarea
              key={i}
              placeholder="Paste an example of content written in your brand voice..."
              value={ex}
              onChange={(e) => {
                const next = [...examples];
                next[i] = e.target.value;
                setExamples(next);
              }}
              className="min-h-[80px]"
            />
          ))}
          {examples.length < 3 && (
            <Button type="button" variant="ghost" size="sm" onClick={() => setExamples([...examples, ""])}>
              + Add another example
            </Button>
          )}
        </div>

        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Brand Voice
        </Button>
      </CardContent>
    </Card>
  );
}
