import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, ShoppingBag, UserRound } from "lucide-react";
import { useState, type PropsWithChildren } from "react";
import { useAuthSession, useLogoutMutation } from "@/features/auth/auth-service";
import { Button } from "@/components/ui/button";

export function SiteShell({ children }: PropsWithChildren) {
  const navigate = useNavigate();
  const session = useAuthSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const logoutMutation = useLogoutMutation();
  const isAuthenticated = Boolean(session.accessToken && session.user?.email);

  async function handleSignOut() {
    setIsSigningOut(true);

    try {
      await logoutMutation.mutateAsync();
    } finally {
      setIsSigningOut(false);
      await navigate({ to: "/login" });
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2 text-primary">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">MastermindCMS Storefront</p>
              <p className="text-xs text-muted-foreground">Unified app shell</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-2 md:flex">
              <Link to="/">
                <Button variant="ghost">Home</Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
            </nav>

            {isAuthenticated ? (
              <>
                <div className="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground lg:flex">
                  <UserRound className="h-4 w-4" />
                  {session.user?.email}
                </div>
                <Button
                  variant="outline"
                  className="inline-flex gap-2"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                >
                  <LogOut className="h-4 w-4" />
                  {isSigningOut ? "Signing out..." : "Sign out"}
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost">Sign in</Button>
                </Link>
                <Link to="/register">
                  <Button>Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <div>{children}</div>

      <footer className="border-t border-border/70 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium text-foreground">MastermindCMS Storefront Template</p>
            <p>Common header and footer for catalog, auth and protected pages.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/" className="transition hover:text-foreground">
              Home
            </Link>
            {isAuthenticated ? (
              <Link to="/dashboard" className="transition hover:text-foreground">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="transition hover:text-foreground">
                  Login
                </Link>
                <Link to="/register" className="transition hover:text-foreground">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
