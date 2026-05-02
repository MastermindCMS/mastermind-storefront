import { LayoutDashboard } from "lucide-react";
import type { PropsWithChildren } from "react";

export function AppShell({ children }: PropsWithChildren) {
  return (
    <main className="bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2 text-primary">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">MastermindCMS</p>
            <p className="text-xs text-muted-foreground">Protected app shell placeholder</p>
          </div>
        </div>
        <div>{children}</div>
      </div>
    </main>
  );
}
