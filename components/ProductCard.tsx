import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import type { Product } from "@/data/products";
import clsx from "clsx";

const freqColors: Record<string, string> = {
  LF: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  HF: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  UHF: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col bg-slate-900/60 border border-slate-800/80 hover:border-sky-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-1"
    >
      {/* Image area */}
      <div className="relative h-48 bg-slate-800/50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-indigo-500/5" />
        <div className="relative z-10 text-slate-600 text-7xl font-bold select-none opacity-20">
          {product.sku.slice(0, 2)}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-2xl bg-slate-700/50 border border-slate-600/30 flex items-center justify-center">
            <Zap className="w-10 h-10 text-sky-400/60" />
          </div>
        </div>
        {product.badge && (
          <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500 text-white shadow-sm">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3">
          <span
            className={clsx(
              "text-xs font-semibold px-2 py-0.5 rounded-full border",
              freqColors[product.frequency]
            )}
          >
            {product.frequency}
          </span>
          <span className="text-xs text-slate-500 font-mono">{product.sku}</span>
        </div>
        <h3 className="font-semibold text-slate-100 group-hover:text-sky-400 transition-colors mb-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed flex-1 line-clamp-3">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center text-sm font-medium text-sky-400 gap-1 group-hover:gap-2 transition-all">
          View Details <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
