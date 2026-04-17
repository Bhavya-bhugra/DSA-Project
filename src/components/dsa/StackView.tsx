import { useState } from "react";
import { MenuButton } from "./MenuButton";
import { Terminal, nextLogId, type LogEntry } from "./Terminal";
import { CodePreview } from "./CodePreview";

const MAX = 8;

const CODE = `class Stack {
  int arr[MAX]; int top = -1;
public:
  void push(int val) {
    if (top == MAX - 1) { cout << "Overflow"; return; }
    arr[++top] = val;
  }
  int pop() {
    if (top == -1) { cout << "Underflow"; return -1; }
    return arr[top--];
  }
  int peek() { return top == -1 ? -1 : arr[top]; }
};`;

let itemId = 0;

export function StackView({ onExit }: { onExit: () => void }) {
  const [stack, setStack] = useState<{ id: number; value: number }[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [count, setCount] = useState("1");
  const [value, setValue] = useState("");

  const log = (type: LogEntry["type"], text: string) =>
    setLogs((l) => [...l, { id: nextLogId(), type, text }]);

  const push = () => {
    const n = Math.max(1, Math.min(parseInt(count) || 1, MAX));
    if (stack.length + n > MAX) {
      return log("error", `Stack overflow! Max size is ${MAX}`);
    }
    const base = value === "" ? null : parseInt(value) || 0;
    const newItems = Array.from({ length: n }, (_, i) => ({
      id: ++itemId,
      value: base === null ? Math.floor(Math.random() * 90) + 10 : base + i,
    }));
    setStack([...stack, ...newItems]);
    log("success", `Pushed ${n} element(s) ✓`);
    setValue("");
  };

  const pop = () => {
    if (stack.length === 0) return log("error", "Stack underflow! Stack is empty");
    const top = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    log("warning", `Popped ${top.value}`);
  };

  const peek = () => {
    if (stack.length === 0) return log("error", "Stack is empty — nothing to peek");
    log("info", `Top element = ${stack[stack.length - 1].value}`);
  };

  const display = () => {
    if (stack.length === 0) return log("info", "Stack: []");
    log("info", `Stack (bottom→top): [${stack.map((s) => s.value).join(", ")}]`);
  };

  const reset = () => {
    setStack([]);
    log("warning", "Stack reset");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-2">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          {"// switch (stack)"}
        </h2>

        <div className="space-y-2 rounded-lg border border-border bg-card p-3">
          <label className="text-xs text-muted-foreground">value (optional)</label>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="random"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          <label className="text-xs text-muted-foreground">how many elements?</label>
          <input
            value={count}
            onChange={(e) => setCount(e.target.value)}
            type="number"
            min={1}
            max={MAX}
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        <MenuButton index={1} onClick={push}>
          Push
        </MenuButton>
        <MenuButton index={2} onClick={pop}>
          Pop
        </MenuButton>
        <MenuButton index={3} onClick={peek}>
          Peek
        </MenuButton>
        <MenuButton index={4} onClick={display}>
          Display Stack
        </MenuButton>
        <MenuButton index={5} onClick={reset}>
          Reset
        </MenuButton>
        <MenuButton index={0} onClick={onExit} variant="exit">
          Exit to Main Menu
        </MenuButton>
      </aside>

      <section className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-6 min-h-[420px]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm text-muted-foreground">
              <span className="text-primary">▸</span> Visualization — Stack (LIFO)
            </h3>
            <span className="text-xs text-muted-foreground">
              size {stack.length} / {MAX}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div className="flex w-44 flex-col-reverse gap-1">
              {stack.map((item, i) => {
                const isTop = i === stack.length - 1;
                return (
                  <div
                    key={item.id}
                    className={`flex h-12 items-center justify-center rounded-md border-2 text-lg font-bold animate-node-in ${
                      isTop
                        ? "border-primary bg-primary text-primary-foreground animate-pulse-glow"
                        : "border-node bg-node/80 text-node-foreground"
                    }`}
                  >
                    {item.value}
                    {isTop && (
                      <span className="ml-3 text-xs font-normal opacity-70">← TOP</span>
                    )}
                  </div>
                );
              })}
              {Array.from({ length: MAX - stack.length }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="h-12 rounded-md border-2 border-dashed border-border/50"
                />
              ))}
            </div>
            <div className="mt-2 w-44 border-t-4 border-double border-muted-foreground" />
            <span className="text-xs text-muted-foreground">base</span>
          </div>
        </div>

        <Terminal logs={logs} />

        <CodePreview title="Stack class" code={CODE} />
      </section>
    </div>
  );
}
