import { useState } from "react";
import { MenuButton } from "./MenuButton";
import { Terminal, nextLogId, type LogEntry } from "./Terminal";
import { CodePreview } from "./CodePreview";

const MAX = 8;

const CODE = `class Queue {
  int arr[MAX]; int front = -1, rear = -1;
public:
  void enqueue(int val) {
    if (rear == MAX - 1) { cout << "Overflow"; return; }
    if (front == -1) front = 0;
    arr[++rear] = val;
  }
  int dequeue() {
    if (front == -1 || front > rear) { cout << "Underflow"; return -1; }
    return arr[front++];
  }
};`;

let itemId = 0;

export function QueueView({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState<{ id: number; value: number }[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [count, setCount] = useState("1");
  const [value, setValue] = useState("");

  const log = (type: LogEntry["type"], text: string) =>
    setLogs((l) => [...l, { id: nextLogId(), type, text }]);

  const enqueue = () => {
    const n = Math.max(1, Math.min(parseInt(count) || 1, MAX));
    if (queue.length + n > MAX) {
      return log("error", `Queue overflow! Max size is ${MAX}`);
    }
    const base = value === "" ? null : parseInt(value) || 0;
    const newItems = Array.from({ length: n }, (_, i) => ({
      id: ++itemId,
      value: base === null ? Math.floor(Math.random() * 90) + 10 : base + i,
    }));
    setQueue([...queue, ...newItems]);
    log("success", `Enqueued ${n} element(s) ✓`);
    setValue("");
  };

  const dequeue = () => {
    if (queue.length === 0) return log("error", "Queue underflow! Queue is empty");
    const front = queue[0];
    setQueue(queue.slice(1));
    log("warning", `Dequeued ${front.value}`);
  };

  const display = () => {
    if (queue.length === 0) return log("info", "Queue: []");
    log("info", `Queue (front→rear): [${queue.map((q) => q.value).join(", ")}]`);
  };

  const reset = () => {
    setQueue([]);
    log("warning", "Queue reset");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-2">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          {"// switch (queue)"}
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

        <MenuButton index={1} onClick={enqueue}>
          Enqueue
        </MenuButton>
        <MenuButton index={2} onClick={dequeue}>
          Dequeue
        </MenuButton>
        <MenuButton index={3} onClick={display}>
          Display Queue
        </MenuButton>
        <MenuButton index={4} onClick={reset}>
          Reset
        </MenuButton>
        <MenuButton index={0} onClick={onExit} variant="exit">
          Exit to Main Menu
        </MenuButton>
      </aside>

      <section className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-6 min-h-[260px]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm text-muted-foreground">
              <span className="text-primary">▸</span> Visualization — Queue (FIFO)
            </h3>
            <span className="text-xs text-muted-foreground">
              size {queue.length} / {MAX}
            </span>
          </div>

          <div className="flex flex-col gap-3 py-4">
            <div className="flex justify-between px-2 text-xs">
              <span className="text-accent">↓ FRONT (dequeue)</span>
              <span className="text-primary">REAR (enqueue) ↓</span>
            </div>
            <div className="scrollbar-thin flex items-center gap-1 overflow-x-auto rounded-md border-2 border-dashed border-border p-3">
              {queue.length === 0 ? (
                <div className="w-full py-6 text-center text-muted-foreground">
                  ── empty queue ──
                </div>
              ) : (
                queue.map((item, i) => (
                  <div key={item.id} className="flex items-center gap-1 animate-node-in">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-md border-2 text-lg font-bold ${
                        i === 0
                          ? "border-accent bg-accent text-accent-foreground animate-pulse-glow"
                          : i === queue.length - 1
                            ? "border-primary bg-primary/90 text-primary-foreground"
                            : "border-node bg-node/80 text-node-foreground"
                      }`}
                    >
                      {item.value}
                    </div>
                    {i < queue.length - 1 && (
                      <span className="text-muted-foreground">·</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <Terminal logs={logs} />

        <CodePreview title="Queue class" code={CODE} />
      </section>
    </div>
  );
}
