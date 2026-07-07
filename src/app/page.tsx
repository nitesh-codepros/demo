"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import PlanCard from "@/components/PlanCard";
import { fetchProducts } from "@/lib/api";
import type { Product } from "@/types";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-noir via-charcoal/30 to-noir" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,83,0.08),transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Premium Streaming
          </p>
          <h1 className="font-display text-5xl font-bold leading-tight text-white md:text-7xl">
            Cinema, Redefined
            <span className="block text-gold">For You</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-silver">
            Curated collections, exclusive releases, and breathtaking quality.
            Your personal theater, anywhere.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#plans"
              className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-noir transition-colors hover:bg-gold-light"
            >
              View Plans
            </a>
            <a
              href="#features"
              className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Pricing
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-white">
              Choose Your Experience
            </h2>
            <p className="mt-4 text-silver">
              No hidden fees. Cancel anytime.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-96 animate-pulse rounded-2xl border border-white/10 bg-charcoal/50"
                />
              ))
            ) : error ? (
              <div className="col-span-3 text-center text-silver">
                <p>Failed to load plans.</p>
                <p className="mt-1 text-sm text-silver/60">{error}</p>
              </div>
            ) : (
              products.map((product, i) => (
                <PlanCard
                  key={product.product_id}
                  product={product}
                  highlighted={i === 1}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Why StreamVault
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-white">
              The Ultimate Streaming Experience
            </h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "4K Ultra HD",
                desc: "Crystal-clear picture quality with HDR10+ and Dolby Vision support.",
                icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
              },
              {
                title: "Offline Downloads",
                desc: "Download your favorites and watch anywhere, even without internet.",
                icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
              },
              {
                title: "Multi-Device",
                desc: "Stream on your TV, phone, tablet, or laptop seamlessly.",
                icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
              },
              {
                title: "Exclusive Content",
                desc: "Access originals and early releases you won't find anywhere else.",
                icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/5 bg-charcoal/30 p-6 transition-colors hover:border-gold/20"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
                  <svg
                    className="h-5 w-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={feature.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-silver">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="font-display text-xl font-bold text-gold">
            StreamVault
          </p>
          <p className="mt-2 text-sm text-silver">
            &copy; {new Date().getFullYear()} StreamVault. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
