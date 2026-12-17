"use client";

import { Printer } from "lucide-react";

export function PrintPolicy({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline print:hidden">
      <Printer aria-hidden size={17} /> {label}
    </button>
  );
}
