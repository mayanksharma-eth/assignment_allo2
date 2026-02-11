"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TransferCopyField } from "@/types/shareholders";

interface CopyFieldGridProps {
  fields: TransferCopyField[];
}

export function CopyFieldGrid({ fields }: CopyFieldGridProps) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  if (fields.length === 0) {
    return null;
  }

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => setCopiedValue(null), 1200);
    } catch {
      setCopiedValue(null);
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-base">Quick Copy Fields</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) => {
          const isCopied = copiedValue === field.value;

          return (
            <div key={`${field.key}:${field.value}`} className="rounded-lg border border-gray-100 p-3">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                {field.key}
              </p>
              <div className="flex items-center justify-between gap-2">
                <code className="truncate rounded bg-gray-100 px-2 py-1 text-xs text-gray-900">
                  {field.value}
                </code>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleCopy(field.value)}
                  aria-label={`Copy ${field.key}`}
                >
                  {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
