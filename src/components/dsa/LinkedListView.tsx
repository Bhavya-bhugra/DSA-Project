import { useState } from "react";
import { MenuButton } from "./MenuButton";
import { Terminal, nextLogId, type LogEntry } from "./Terminal";
import { CodePreview } from "./CodePreview";

type Node = { id: number; value: number };
let nodeId = 0;

const CODE = {
  insertBegin: `void insertAtBeginning(Node*& head, int val) {
  Node* newNode = new Node{val, head};
  head = newNode;
}`,
  insertEnd: `void insertAtEnd(Node*& head, int val) {
  Node* newNode = new Node{val, nullptr};
  if (!head) { head = newNode; return; }
  Node* t = head;
  while (t->next) t = t->next;
  t->next = newNode;
}`,
  deleteBegin: `void deleteAtBeginning(Node*& head) {
  if (!head) return;
  Node* t = head;
  head = head->next;
  delete t;
}`,
  deleteEnd: `void deleteAtEnd(Node*& head) {
  if (!head) return;
  if (!head->next) { delete head; head = nullptr; return; }
  Node* t = head;
  while (t->next->next) t = t->next;
  delete t->next;
  t->next = nullptr;
}`,
};

export function LinkedListView({ onExit }: { onExit: () => void }) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [count, setCount] = useState("1");
  const [value, setValue] = useState("");

  const log = (type: LogEntry["type"], text: string) =>
    setLogs((l) => [...l, { id: nextLogId(), type, text }]);

  const parseCount = () => {
    const n = parseInt(count);
    return isNaN(n) || n < 1 ? 1 : Math.min(n, 8);
  };

  const insertBeginning = () => {
    const n = parseCount();
    const base = value === "" ? Math.floor(Math.random() * 90) + 10 : parseInt(value) || 0;
    const newNodes: Node[] = [];
    for (let i = 0; i < n; i++) {
      newNodes.push({ id: ++nodeId, value: value === "" ? Math.floor(Math.random() * 90) + 10 : base + i });
    }
    setNodes([...newNodes.reverse(), ...nodes]);
    log("success", `Inserted ${n} node(s) at beginning ✓`);
    setValue("");
  };

  const insertEnd = () => {
    const n = parseCount();
    const base = value === "" ? Math.floor(Math.random() * 90) + 10 : parseInt(value) || 0;
    const newNodes: Node[] = [];
    for (let i = 0; i < n; i++) {
      newNodes.push({ id: ++nodeId, value: value === "" ? Math.floor(Math.random() * 90) + 10 : base + i });
    }
    setNodes([...nodes, ...newNodes]);
    log("success", `Inserted ${n} node(s) at end ✓`);
    setValue("");
  };

  const deleteBeginning = () => {
    if (nodes.length === 0) return log("error", "List is empty — nothing to delete");
    const [first, ...rest] = nodes;
    setNodes(rest);
    log("warning", `Deleted node {${first.value}} from beginning`);
  };

  const deleteEnd = () => {
    if (nodes.length === 0) return log("error", "List is empty — nothing to delete");
    const last = nodes[nodes.length - 1];
    setNodes(nodes.slice(0, -1));
    log("warning", `Deleted node {${last.value}} from end`);
  };

  const display = () => {
    if (nodes.length === 0) return log("info", "List: NULL");
    log("info", `List: ${nodes.map((n) => n.value).join(" → ")} → NULL`);
  };

  const reset = () => {
    setNodes([]);
    log("warning", "Linked list reset");
  };

  const codeMap: Record<string, string> = {
    "Linked List Operations": `${CODE.insertBegin}\n\n${CODE.insertEnd}\n\n${CODE.deleteBegin}\n\n${CODE.deleteEnd}`,
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-2">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          {"// switch (linkedList)"}
        </h2>

        <div className="space-y-2 rounded-lg border border-border bg-card p-3">
          <label className="text-xs text-muted-foreground">value (optional)</label>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="random"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          <label className="text-xs text-muted-foreground">how many nodes?</label>
          <input
            value={count}
            onChange={(e) => setCount(e.target.value)}
            type="number"
            min={1}
            max={8}
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        <MenuButton index={1} onClick={insertBeginning}>
          Insertion at Beginning
        </MenuButton>
        <MenuButton index={2} onClick={insertEnd}>
          Insertion at End
        </MenuButton>
        <MenuButton index={3} onClick={deleteBeginning}>
          Deletion at Beginning
        </MenuButton>
        <MenuButton index={4} onClick={deleteEnd}>
          Deletion at End
        </MenuButton>
        <MenuButton index={5} onClick={display}>
          Display Linked List
        </MenuButton>
        <MenuButton index={6} onClick={reset}>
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
              <span className="text-primary">▸</span> Visualization — Singly Linked List
            </h3>
            <span className="text-xs text-muted-foreground">{nodes.length} node(s)</span>
          </div>

          {nodes.length === 0 ? (
            <div className="flex h-40 items-center justify-center text-muted-foreground">
              head → <span className="ml-2 font-bold text-destructive">NULL</span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 py-6">
              <span className="text-sm text-accent">head →</span>
              {nodes.map((n) => (
                <div key={n.id} className="flex items-center gap-2 animate-node-in">
                  <div className="flex items-stretch overflow-hidden rounded-md border-2 border-node">
                    <div className="flex h-14 w-14 items-center justify-center bg-node text-lg font-bold text-node-foreground">
                      {n.value}
                    </div>
                    <div className="flex h-14 w-6 items-center justify-center border-l-2 border-node bg-card text-xs text-muted-foreground">
                      •
                    </div>
                  </div>
                  <span className="text-xl text-primary">→</span>
                </div>
              ))}
              <span className="font-bold text-destructive">NULL</span>
            </div>
          )}
        </div>

        <Terminal logs={logs} />

        {Object.entries(codeMap).map(([k, v]) => (
          <CodePreview key={k} title={k} code={v} />
        ))}
      </section>
    </div>
  );
}
