"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import { products, productCategories, type ProductCategory } from "@/data/products";
import clsx from "clsx";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as ProductCategory) || "all";
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) => {
    const matchesCat = activeCategory === "all" || p.category === activeCategory;
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 border-b border-slate-800/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/6 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-sky-400" /> Product Catalogue
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              RFID Hardware
              <span className="gradient-text block">for Every Application</span>
            </h1>
            <p className="text-slate-400 max-w-2xl">
              Browse our complete range of LF, HF, and UHF RFID readers, OEM modules,
              smart cards, tags, wristbands, and evaluation kits.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-30 bg-[#0a0f1e]/95 backdrop-blur border-b border-slate-800/60 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2 flex-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={clsx(
                "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                activeCategory === "all"
                  ? "bg-sky-500 border-sky-500 text-white"
                  : "bg-transparent border-slate-700 text-slate-400 hover:border-sky-500/50 hover:text-sky-400"
              )}
            >
              All
            </button>
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all whitespace-nowrap",
                  activeCategory === cat.id
                    ? "bg-sky-500 border-sky-500 text-white"
                    : "bg-transparent border-slate-700 text-slate-400 hover:border-sky-500/50 hover:text-sky-400"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-56 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search products…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-slate-400">
            <p className="text-lg">No products found.</p>
            <button
              onClick={() => { setActiveCategory("all"); setQuery(""); }}
              className="mt-4 text-sky-400 hover:text-sky-300 text-sm underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <AnimatedSection key={product.id} delay={Math.min(i * 0.06, 0.4)}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>
        )}
        <p className="mt-8 text-center text-sm text-slate-500">
          Showing {filtered.length} of {products.length} products
        </p>
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-slate-400">Loading…</div>}>
      <ProductsContent />
    </Suspense>
  );
}
