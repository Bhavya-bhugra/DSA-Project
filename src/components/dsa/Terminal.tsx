import { useEffect, useRef } from "react";

export type LogEntry = {
  id: number;
  type: "info" | "success" | "error" | "warning" | "input";
  text: string;
};

export function Terminal({ logs }: { logs: LogEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [logs]);

  const colorFor = (t: LogEntry["type"]) => {
    switch (t) {
      case "success":
        return "text-success";
      case "error":
        return "text-destructive";
      case "warning":
        return "text-warning";
      case "input":
        return "text-accent";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="rounded-lg border border-border bg-terminal overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border bg-card px-3 py-2">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-destructive/80" />
          <span className="h-3 w-3 rounded-full bg-warning/80" />
          <span className="h-3 w-3 rounded-full bg-success/80" />
        </div>
        <span className="ml-2 text-xs text-muted-foreground">dsa-visualizer ~ output</span>
      </div>
      <div
        ref={ref}
        className="scrollbar-thin h-48 overflow-y-auto p-3 text-sm leading-relaxed"
      >
        {logs.length === 0 && (
          <div className="text-muted-foreground">
            <span className="text-primary">$</span> waiting for command<span className="cursor-blink" />
          </div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="animate-slide-in-left">
            <span className="text-primary">$</span>{" "}
            <span className={colorFor(log.type)}>{log.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

let logId = 0;
export const nextLogId = () => ++logId;
