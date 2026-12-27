import React from "react";
import { GraduationCap, Layers } from "lucide-react";

interface ProductMockupProps {
  slug: string;
  compact?: boolean;
}

export function ProductMockup({ slug, compact = false }: ProductMockupProps) {
  if (slug === "group-4") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${
          compact ? "p-4" : "p-6 sm:p-8"
        }`}
        role="img"
        aria-label="Radience Group 4 exam preparation platform interface preview"
      >
        <div className="rounded-lg border border-slate-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-electric-50 text-electric-600">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-navy-900">
                Radience Group 4 Portal
              </span>
            </div>
            <span className="rounded-full bg-electric-50 px-2 py-0.5 text-[10px] font-medium text-electric-600">
              EdTech
            </span>
          </div>
          <div className="space-y-2.5 p-4">
            <div className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2">
              <span className="text-[11px] font-semibold text-navy-900">
                Structured Study Modules
              </span>
              <span className="h-2 w-12 rounded-full bg-electric-500/80" />
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="h-2 w-3/4 rounded bg-navy-900/80" />
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="h-6 rounded border border-slate-200 bg-slate-50" />
                <div className="h-6 rounded border border-electric-500 bg-electric-50" />
                <div className="h-6 rounded border border-slate-200 bg-slate-50" />
                <div className="h-6 rounded border border-slate-200 bg-slate-50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${
        compact ? "p-4" : "p-6 sm:p-8"
      }`}
      role="img"
      aria-label="Radience digital platform interface preview"
    >
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-electric-600" aria-hidden="true" />
          <div className="h-2.5 w-32 rounded bg-navy-900/80" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full rounded bg-slate-200" />
          <div className="h-2 w-5/6 rounded bg-slate-200" />
          <div className="h-2 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
