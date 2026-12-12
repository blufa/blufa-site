import { ImageIcon } from "lucide-react";

export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 border border-border-2 bg-bg-light text-center text-[13px] font-semibold text-muted ${className}`}
    >
      <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
      {label}
    </div>
  );
}
