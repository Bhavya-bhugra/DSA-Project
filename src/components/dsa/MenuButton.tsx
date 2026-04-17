import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  index: number;
  children: ReactNode;
  onClick: () => void;
  variant?: "default" | "exit";
  disabled?: boolean;
};

export function MenuButton({ index, children, onClick, variant = "default", disabled }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group flex w-full items-center gap-3 rounded-md border border-border bg-card px-4 py-3 text-left font-mono text-sm transition-all",
        "hover:border-primary hover:bg-secondary hover:translate-x-1",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-x-0",
        variant === "exit" &&
          "hover:border-destructive hover:text-destructive"
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded border border-border bg-background text-xs font-bold",
          variant === "default" && "text-primary group-hover:border-primary",
          variant === "exit" && "text-destructive group-hover:border-destructive"
        )}
      >
        {index}
      </span>
      <span className="flex-1">{children}</span>
      <span className="text-muted-foreground group-hover:text-primary">→</span>
    </button>
  );
}
