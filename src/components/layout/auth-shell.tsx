import { ShieldCheck } from "lucide-react";
import type { PropsWithChildren } from "react";

export function AuthShell({ children }: PropsWithChildren) {
  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(30,64,175,0.16),_transparent_30%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_45%,_#ffffff_100%)] px-4 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-14rem)] max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.9fr]">
        <section className="hidden rounded-[2rem] border border-white/60 bg-slate-950 p-10 text-white shadow-2xl lg:flex lg:flex-col lg:justify-between">
          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-100">
            <ShieldCheck className="h-4 w-4" />
            MastermindCMS auth starter
          </div>
          <div className="space-y-5">
            <p className="max-w-md text-sm uppercase tracking-[0.3em] text-sky-200/80">
              React + TanStack Router + shadcn/ui style
            </p>
            <h1 className="max-w-xl text-5xl font-semibold leading-tight">
              Screens and routing first. JWT integration next.
            </h1>
            <p className="max-w-lg text-base leading-7 text-slate-300">
              The UI already separates public auth flows from future protected
              routes, so wiring MastermindCMS endpoints later stays local to the auth layer.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Login, registration and recovery screens
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Ready for JWT token storage and route guards
            </div>
          </div>
        </section>
        <section className="flex items-center justify-center">{children}</section>
      </div>
    </div>
  );
}
