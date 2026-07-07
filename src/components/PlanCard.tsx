import Link from "next/link";
import type { Product } from "@/types";

export default function PlanCard({
  product,
  highlighted,
}: {
  product: Product;
  highlighted?: boolean;
}) {
  const plan = product.plan[0];
  const billing = plan?.billing_periods.find((bp) => bp.is_current);
  const features = product.features_and_benefits
    ? product.features_and_benefits.split(", ").filter(Boolean)
    : [];

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
        highlighted
          ? "border-gold/40 bg-gradient-to-b from-gold/10 to-transparent shadow-[0_0_40px_rgba(212,168,83,0.1)]"
          : "border-white/10 bg-charcoal/50 hover:border-white/20"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-noir">
          Most Popular
        </span>
      )}
      <h3 className="font-display text-2xl font-bold text-white">
        {product.name}
      </h3>
      <p className="mt-1 text-sm text-silver">{product.description}</p>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold text-gold">
          {billing?.currency} {billing ? parseFloat(billing.price).toLocaleString() : "—"}
        </span>
        <span className="text-sm text-silver">/{billing?.label?.toLowerCase()}</span>
      </div>
      {product.vat.is_vat_active && (
        <p className="mt-1 text-xs text-silver/60">
          +{product.vat.vat_percentage}% VAT ({product.vat.vat_type})
        </p>
      )}
      <ul className="mt-8 flex flex-1 flex-col gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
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
            <span className="text-silver-light">{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href={`/checkout?product=${product.product_id}&plan=${plan?.plan_id}&pbp=${billing?.pbp_id}`}
        className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-colors ${
          highlighted
            ? "bg-gold text-noir hover:bg-gold-light"
            : "border border-white/20 text-white hover:border-gold hover:text-gold"
        }`}
      >
        Choose {product.name.replace(" Streaming", "")}
      </Link>
    </div>
  );
}
