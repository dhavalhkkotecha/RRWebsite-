import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Zap } from "lucide-react";
import { products, getProductBySlug } from "@/data/products";
import AnimatedSection from "@/components/AnimatedSection";
import clsx from "clsx";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} (${product.sku})`,
    description: product.shortDescription,
  };
}

const freqBadge: Record<string, string> = {
  LF: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  HF: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  UHF: "bg-violet-500/10 text-violet-400 border-violet-500/30",
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-400 text-sm mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Image / visual */}
          <AnimatedSection direction="left">
            <div className="aspect-square rounded-3xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-indigo-500/5" />
              {product.badge && (
                <span className="absolute top-5 left-5 text-xs font-semibold px-3 py-1.5 rounded-full bg-sky-500 text-white shadow z-10">
                  {product.badge}
                </span>
              )}
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 rounded-3xl bg-slate-800/60 border border-slate-700/40 flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-16 h-16 text-sky-400/50" />
                </div>
                <p className="text-slate-500 text-sm">Product image coming soon</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Details */}
          <AnimatedSection direction="right">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={clsx(
                    "text-xs font-bold px-3 py-1.5 rounded-full border",
                    freqBadge[product.frequency]
                  )}
                >
                  {product.frequency} RFID
                </span>
                <span className="text-xs font-mono text-slate-500 bg-slate-800/60 px-2.5 py-1.5 rounded-lg border border-slate-700/40">
                  {product.sku}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-snug">
                {product.name}
              </h1>
              <p className="text-slate-400 leading-relaxed mb-8">{product.description}</p>

              {/* Key features */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/25"
                >
                  Request a Quote
                </Link>
                <a
                  href="mailto:techsales@rapidradio.co.in"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm transition-all"
                >
                  Email Sales
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Specs */}
        <AnimatedSection className="mt-16" delay={0.1}>
          <h2 className="text-xl font-bold text-white mb-6">Technical Specifications</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-800/60 bg-slate-900/40">
            <table className="w-full text-sm">
              <tbody>
                {product.specifications.map((spec, i) => (
                  <tr
                    key={spec.label}
                    className={clsx(
                      "border-b border-slate-800/60 last:border-b-0",
                      i % 2 === 0 ? "bg-transparent" : "bg-slate-800/20"
                    )}
                  >
                    <td className="px-6 py-3.5 font-semibold text-slate-300 w-48">{spec.label}</td>
                    <td className="px-6 py-3.5 text-slate-400">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        {/* Related */}
        {related.length > 0 && (
          <AnimatedSection className="mt-16">
            <h2 className="text-xl font-bold text-white mb-6">Related Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/70 hover:border-sky-500/40 transition-all group"
                >
                  <div className="text-xs font-mono text-slate-500 mb-2">{p.sku}</div>
                  <h4 className="font-semibold text-slate-200 group-hover:text-sky-400 transition-colors mb-1">
                    {p.name}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{p.shortDescription}</p>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}
