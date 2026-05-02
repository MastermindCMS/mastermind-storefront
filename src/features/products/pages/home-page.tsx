import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthSession } from "@/features/auth/auth-service";
import { ProductCard } from "@/features/products/components/product-card";
import { useFeaturedProductsQuery } from "@/features/products/product-service";

export function HomePage() {
  const session = useAuthSession();
  const isAuthenticated = Boolean(session.accessToken && session.user?.email);
  const featuredProductsQuery = useFeaturedProductsQuery();
  const featuredProducts = featuredProductsQuery.data ?? [];

  return (
    <div className="bg-[linear-gradient(180deg,_#fffef8_0%,_#f8fafc_48%,_#eef6f4_100%)]">
      <section className="border-b border-border/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              Product showcase template
            </div>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-foreground">
                A storefront-ready landing page with product cards.
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                This is a static catalog shell for your main page. Product fetching is not
                wired yet, but the feature structure is already prepared for a future REST API.
              </p>
            </div>
            {isAuthenticated ? (
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/dashboard">
                  <Button size="lg" className="gap-2">
                    Open dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/login">
                  <Button size="lg">Sign in</Button>
                </Link>
                <Link to="/register">
                  <Button variant="outline" size="lg">
                    Create account
                  </Button>
                </Link>
              </div>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl">
              <Store className="h-8 w-8 text-emerald-300" />
              <p className="mt-8 text-sm uppercase tracking-[0.24em] text-slate-300">
                Ready for catalog API
              </p>
              <p className="mt-3 text-2xl font-semibold">4 featured product cards</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Swap mock data for REST responses without changing the page layout.
              </p>
            </div>
            <div className="rounded-[2rem] border border-border/70 bg-white/90 p-6 shadow-lg">
              <p className="text-sm uppercase tracking-[0.24em] text-primary">
                Included now
              </p>
              <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                <p>Product card component with title, image, badge and price.</p>
                <p>Dedicated product types and a separate service file for future REST calls.</p>
                <p>Home page sections that can scale into a real storefront.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              Featured products
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Card grid for the main catalog block
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 text-muted-foreground md:block">
            The current page uses local mock data. Future REST methods are prepared in the
            product service.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-[2rem] border border-border/70 bg-white/90 p-8 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                Next step
              </p>
              <h3 className="text-2xl font-semibold text-foreground">
                Connect REST endpoints when the backend catalog is ready.
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/dashboard">
                <Button variant="outline" className="gap-2">
                  Open dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
