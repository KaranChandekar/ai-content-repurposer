"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Loader2 } from "lucide-react";

interface Generation {
  id: string;
  input: string;
  output: Record<string, unknown>;
  formats: string[];
  createdAt: string;
}

export default function HistoryPage() {
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetchGenerations();
  }, [page, search]);

  async function fetchGenerations() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page) });
      if (search) params.set("search", search);
      const res = await fetch(`/api/generations?${params}`);
      if (res.ok) {
        const data = await res.json();
        setGenerations(data.generations);
        setTotalPages(data.pages);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Generation History</h2>
        <p className="text-muted-foreground">Browse and search your past content generations.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by content..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="pl-10"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : generations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              {search ? "No generations match your search." : "No generations yet."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {generations.map((gen) => (
            <Card
              key={gen.id}
              className="cursor-pointer transition-colors hover:bg-muted/50"
              onClick={() => setExpandedId(expandedId === gen.id ? null : gen.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium truncate max-w-md">
                    {gen.input.substring(0, 100)}...
                  </CardTitle>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {new Date(gen.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex gap-1">
                  {gen.formats.map((f) => (
                    <Badge key={f} variant="secondary" className="text-xs">{f}</Badge>
                  ))}
                </div>
              </CardHeader>
              {expandedId === gen.id && (
                <CardContent>
                  <pre className="max-h-60 overflow-auto rounded bg-muted p-3 text-xs">
                    {JSON.stringify(gen.output, null, 2)}
                  </pre>
                </CardContent>
              )}
            </Card>
          ))}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page + 1)}
                disabled={page >= totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
