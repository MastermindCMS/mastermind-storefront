import { Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Workflow } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAuthSession } from "@/features/auth/auth-service";

export function DashboardPage() {
  const session = getAuthSession();

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
          Protected route placeholder
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          Dashboard stub after successful authentication
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Keep this page behind a future TanStack route guard once JWT login against
          MastermindCMS is live.
        </p>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle className="pt-3">JWT session</CardTitle>
            <CardDescription>Store access and refresh tokens in your auth layer.</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <Workflow className="h-5 w-5 text-primary" />
            <CardTitle className="pt-3">Route protection</CardTitle>
            <CardDescription>Redirect guests from private pages to the login screen.</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <ArrowRight className="h-5 w-5 text-primary" />
            <CardTitle className="pt-3">MastermindCMS API</CardTitle>
            <CardDescription>Swap placeholder handlers for real backend calls.</CardDescription>
          </CardHeader>
        </Card>
      </section>
      <Card>
        <CardHeader>
          <CardTitle>Current session</CardTitle>
          <CardDescription>
            Token is now stored locally after successful login.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Email: {session.user?.email ?? "Guest"}</p>
          <p>
            Access token:{" "}
            {session.accessToken ? `${session.accessToken.slice(0, 32)}...` : "Missing"}
          </p>
          <p>Refresh token: {session.refreshToken ?? "Not provided"}</p>
          <p>Validation source: `/api/v1/auth/validate-token` before protected route entry</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Next integration points</CardTitle>
          <CardDescription>
            The UI is already split into auth flow and protected area, so the remaining
            work is localized.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>1. Add refresh-token flow if backend supports it.</p>
          <p>2. Validate token on app bootstrap for silent session restore.</p>
          <p>3. Extend guards from `/dashboard` to the full private route tree.</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            Return to auth screens
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
