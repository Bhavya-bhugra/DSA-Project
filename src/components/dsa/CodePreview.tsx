import { useState } from "react";

export function CodePreview({ title, code }: { title: string; code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-2 text-sm hover:bg-secondary"
      >
        <span className="text-muted-foreground">
          <span className="text-accent">{"// "}</span>
          C++ logic — {title}
        </span>
        <span className="text-primary">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <pre className="scrollbar-thin overflow-x-auto border-t border-border bg-terminal p-4 text-xs leading-relaxed text-terminal-foreground">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
