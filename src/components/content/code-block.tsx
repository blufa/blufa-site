"use client";

import { useState } from "react";
import { JetBrains_Mono } from "next/font/google";

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"] });

export function CodeBlock({ v, lang, file }: { v: string; lang?: string; file?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard
      .writeText(v)
      .catch(() => undefined)
      .finally(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
  };

  return (
    <div className="min-w-0 border border-footer-border bg-[#0D1420] text-pale-2">
      <div
        className={`${jetbrainsMono.className} flex items-center gap-3 border-b border-footer-border px-3.5 py-2.5 text-[12.5px]`}
      >
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-footer-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-footer-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-footer-border" />
        </span>
        {file ? (
          <span className="min-w-0 flex-1 truncate text-line">{file}</span>
        ) : (
          <span className="flex-1" />
        )}
        {lang ? <span className="text-cyan">{lang}</span> : null}
        <button
          type="button"
          onClick={copy}
          className="whitespace-nowrap border border-footer-border px-2.5 py-1 text-white hover:border-blue hover:bg-blue"
        >
          {copied ? "Copié" : "Copier"}
        </button>
      </div>
      <pre className={`${jetbrainsMono.className} m-0 overflow-x-auto p-5 text-[clamp(12.5px,1.4vw,14.5px)] leading-[1.7]`}>
        <code>{v}</code>
      </pre>
    </div>
  );
}
