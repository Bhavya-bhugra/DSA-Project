import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MenuButton } from "@/components/dsa/MenuButton";
import { LinkedListView } from "@/components/dsa/LinkedListView";
import { StackView } from "@/components/dsa/StackView";
import { QueueView } from "@/components/dsa/QueueView";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DSA Visualizer — Interactive Data Structures" },
      {
        name: "description",
        content:
          "Interactive menu-driven visualizer for Linked List, Stack and Queue. Learn DSA with smooth animations and C++ code previews.",
      },
      { property: "og:title", content: "DSA Visualizer — Interactive Data Structures" },
      {
        property: "og:description",
        content:
          "Interactive menu-driven visualizer for Linked List, Stack and Queue with C++ code previews.",
      },
    ],
  }),
  component: Index,
});

type Screen = "main" | "linked-list" | "stack" | "queue" | "exit";

function Header({ subtitle }: { subtitle: string }) {
  return (
    <header className="mb-8 border-b border-border pb-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md border border-primary bg-primary/10 text-lg font-bold text-primary">
          {"</>"}
        </span>
        <div>
          <h1 className="text-2xl font-bold terminal-glow">
            <span className="text-primary">dsa</span>
            <span className="text-muted-foreground">::</span>
            <span className="text-foreground">visualizer</span>
          </h1>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}

function MainMenu({ onPick }: { onPick: (s: Screen) => void }) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 rounded-lg border border-border bg-card p-6">
        <pre className="text-sm leading-relaxed text-muted-foreground">
{`#include <iostream>
using namespace std;

int main() {
  int choice;
  cout << "===== DSA VISUALIZER =====\\n";
  cin >> choice;
  `}<span className="text-primary">switch (choice) {"{"}</span>
{`
    `}<span className="text-accent">{"// pick an option below ↓"}</span>
{`
  }
}`}<span className="cursor-blink" />
        </pre>
      </div>

      <div className="space-y-2">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
          {"// main menu"}
        </h2>
        <MenuButton index={1} onClick={() => onPick("linked-list")}>
          Linked List
        </MenuButton>
        <MenuButton index={2} onClick={() => onPick("stack")}>
          Stack
        </MenuButton>
        <MenuButton index={3} onClick={() => onPick("queue")}>
          Queue
        </MenuButton>
        <MenuButton index={0} onClick={() => onPick("exit")} variant="exit">
          Exit
        </MenuButton>
      </div>
    </div>
  );
}

function ExitScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-border bg-card p-10 text-center">
      <pre className="text-primary terminal-glow">
{`Process finished with exit code 0
Goodbye! 👋`}
      </pre>
      <button
        onClick={onBack}
        className="mt-6 rounded-md border border-primary bg-primary/10 px-6 py-2 text-sm text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
      >
        ./run again
      </button>
    </div>
  );
}

function Index() {
  const [screen, setScreen] = useState<Screen>("main");

  const subtitleMap: Record<Screen, string> = {
    main: "// menu-driven data structure simulator",
    "linked-list": "// switch(1) → struct Node { int data; Node* next; }",
    stack: "// switch(2) → LIFO — Last In, First Out",
    queue: "// switch(3) → FIFO — First In, First Out",
    exit: "// process terminated",
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Header subtitle={subtitleMap[screen]} />

        {screen !== "main" && screen !== "exit" && (
          <button
            onClick={() => setScreen("main")}
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <span>←</span> back to main menu
          </button>
        )}

        {screen === "main" && <MainMenu onPick={setScreen} />}
        {screen === "linked-list" && <LinkedListView onExit={() => setScreen("main")} />}
        {screen === "stack" && <StackView onExit={() => setScreen("main")} />}
        {screen === "queue" && <QueueView onExit={() => setScreen("main")} />}
        {screen === "exit" && <ExitScreen onBack={() => setScreen("main")} />}

        <footer className="mt-12 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          built for learners — visualize · iterate · understand
        </footer>
      </div>
    </div>
  );
}
