"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();

  const transactionId = searchParams.get("transaction_id") || searchParams.get("txn_id");
  const amount = searchParams.get("amount");
  const currency = searchParams.get("currency") || "NPR";
  const productName = searchParams.get("product") || searchParams.get("product_name");
  const status = searchParams.get("status") || "completed";

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md text-center">
        {/* Animated checkmark */}
        <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center">
          <svg className="h-28 w-28" viewBox="0 0 120 120" fill="none">
            {/* Outer ring */}
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="3"
              className="text-gold/20"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              className="text-gold animate-[circle-draw_0.6s_ease-out_forwards]"
              strokeDasharray="339.292"
              strokeDashoffset="339.292"
            />
            {/* Checkmark */}
            <path
              d="M38 62 L52 76 L82 46"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gold animate-[check-draw_0.4s_ease-out_0.5s_forwards]"
              strokeDasharray="60"
              strokeDashoffset="60"
            />
            {/* Glow pulse */}
            <circle
              cx="60"
              cy="60"
              r="54"
              className="animate-[glow-pulse_2s_ease-in-out_0.8s_infinite]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0"
              style={{ color: "#d4a853" }}
            />
          </svg>
        </div>

        {/* Content with staggered fade-in */}
        <div className="animate-[fade-up_0.5s_ease-out_0.7s_both]">
          <h1 className="font-display text-4xl font-bold text-white">
            Payment Successful
          </h1>
          <p className="mt-3 text-silver">
            Your subscription is now active. Welcome to the experience.
          </p>
        </div>

        {/* Transaction details */}
        <div className="mt-8 animate-[fade-up_0.5s_ease-out_0.9s_both] rounded-2xl border border-white/10 bg-charcoal/50 p-6 text-left">
          {amount && (
            <div className="flex items-baseline justify-between border-b border-white/5 pb-3">
              <span className="text-sm text-silver">Amount Paid</span>
              <span className="font-display text-xl font-bold text-gold">
                {currency} {parseFloat(amount).toLocaleString()}
              </span>
            </div>
          )}
          {productName && (
            <div className="flex justify-between border-b border-white/5 py-3">
              <span className="text-sm text-silver">Plan</span>
              <span className="text-sm text-silver-light">{productName}</span>
            </div>
          )}
          {transactionId && (
            <div className="flex justify-between border-b border-white/5 py-3">
              <span className="text-sm text-silver">Transaction ID</span>
              <span className="font-mono text-xs text-silver-light">
                {transactionId}
              </span>
            </div>
          )}
          <div className="flex justify-between pt-3">
            <span className="text-sm text-silver">Status</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-3 animate-[fade-up_0.5s_ease-out_1.1s_both]">
          <Link
            href="/"
            className="block rounded-full bg-gold py-3.5 text-sm font-semibold text-noir transition-colors hover:bg-gold-light"
          >
            Start Watching
          </Link>
          <Link
            href="/"
            className="block rounded-full border border-white/10 py-3.5 text-sm font-medium text-silver transition-colors hover:border-gold hover:text-gold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
