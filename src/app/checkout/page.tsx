"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { fetchProducts } from "@/lib/api";
import type { Product, CheckoutFormData } from "@/types";

function CheckoutForm() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("product");
  const planId = searchParams.get("plan");

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        const found = data.results.find((p) => p.product_id === productId);
        setProduct(found || data.results[0]);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [productId]);

  const plan = product?.plan.find((p) => p.plan_id === planId) || product?.plan[0];
  const billing = plan?.billing_periods.find((bp) => bp.is_current);
  const features = product?.features_and_benefits
    ? product.features_and_benefits.split(", ").filter(Boolean)
    : [];

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    shippingAddress: "",
    sameAsBilling: true,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CheckoutFormData, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.sameAsBilling && !form.shippingAddress.trim()) {
      newErrors.shippingAddress = "Shipping address is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  }

  function handleChange(
    field: keyof CheckoutFormData,
    value: string | boolean
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="rounded-2xl border border-gold/30 bg-charcoal/50 p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
            <svg
              className="h-8 w-8 text-gold"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="font-display text-3xl font-bold text-white">
            Welcome to StreamVault
          </h2>
          <p className="mt-3 text-silver">
            Your {product?.name} subscription is being processed.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full bg-gold px-8 py-3 text-sm font-semibold text-noir hover:bg-gold-light"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-6">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-silver hover:text-gold"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to plans
        </Link>

        <h1 className="font-display text-4xl font-bold text-white">
          Checkout
        </h1>
        <p className="mt-2 text-silver">Complete your subscription setup.</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-silver-light">
                Full Name <span className="text-gold">*</span>
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-charcoal px-4 py-3 text-white placeholder-silver/50 outline-none transition-colors focus:border-gold"
                placeholder="John Doe"
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-silver-light">
                Phone Number <span className="text-gold">*</span>
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-charcoal px-4 py-3 text-white placeholder-silver/50 outline-none transition-colors focus:border-gold"
                placeholder="+977 98XXXXXXXX"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-silver-light">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-charcoal px-4 py-3 text-white placeholder-silver/50 outline-none transition-colors focus:border-gold"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-silver-light">
                Address
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-charcoal px-4 py-3 text-white placeholder-silver/50 outline-none transition-colors focus:border-gold"
                placeholder="Kathmandu, Nepal"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="sameAsBilling"
                checked={form.sameAsBilling}
                onChange={(e) =>
                  handleChange("sameAsBilling", e.target.checked)
                }
                className="h-4 w-4 accent-gold"
              />
              <label
                htmlFor="sameAsBilling"
                className="text-sm text-silver-light"
              >
                Shipping address same as billing
              </label>
            </div>

            {!form.sameAsBilling && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-silver-light">
                  Shipping Address <span className="text-gold">*</span>
                </label>
                <input
                  type="text"
                  value={form.shippingAddress}
                  onChange={(e) =>
                    handleChange("shippingAddress", e.target.value)
                  }
                  className="w-full rounded-lg border border-white/10 bg-charcoal px-4 py-3 text-white placeholder-silver/50 outline-none transition-colors focus:border-gold"
                  placeholder="Pokhara, Nepal"
                />
                {errors.shippingAddress && (
                  <p className="mt-1 text-sm text-red-400">
                    {errors.shippingAddress}
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-gold py-3.5 text-sm font-semibold text-noir transition-colors hover:bg-gold-light"
            >
              Complete Subscription
            </button>
          </form>

          {/* Plan Summary */}
          <div className="h-fit rounded-2xl border border-white/10 bg-charcoal/50 p-6">
            <h3 className="font-display text-lg font-semibold text-white">
              Order Summary
            </h3>
            {product ? (
              <>
                <div className="mt-4 border-b border-white/5 pb-4">
                  <p className="font-display text-xl font-bold text-gold">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm text-silver">
                    {plan?.plan_name} &mdash; {billing?.label}
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-silver-light"
                    >
                      <svg
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-white/5 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-silver">Subtotal</span>
                    <span className="text-sm text-silver-light">
                      {billing?.currency}{" "}
                      {billing
                        ? parseFloat(billing.price).toLocaleString()
                        : "—"}
                    </span>
                  </div>
                  {product.vat.is_vat_active && (
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-sm text-silver">
                        VAT ({product.vat.vat_percentage}%)
                      </span>
                      <span className="text-sm text-silver-light">
                        {billing?.currency}{" "}
                        {billing
                          ? (
                              (parseFloat(billing.price) *
                                parseFloat(product.vat.vat_percentage || "0")) /
                              100
                            ).toLocaleString()
                          : "—"}
                      </span>
                    </div>
                  )}
                  <div className="mt-3 flex items-baseline justify-between border-t border-white/5 pt-3">
                    <span className="text-sm font-medium text-white">
                      Total
                    </span>
                    <span className="font-display text-2xl font-bold text-gold">
                      {billing?.currency}{" "}
                      {billing
                        ? (
                            parseFloat(billing.price) *
                            (1 +
                              (product.vat.is_vat_active
                                ? parseFloat(product.vat.vat_percentage || "0") / 100
                                : 0))
                          ).toLocaleString()
                        : "—"}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-4 text-center text-sm text-silver">
                No product selected.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </div>
      }
    >
      <CheckoutForm />
    </Suspense>
  );
}
