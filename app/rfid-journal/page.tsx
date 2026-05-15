import type { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import AnimatedSection from "@/components/AnimatedSection";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "RFID Journal",
  description:
    "RFID knowledge base, technical guides, and industry articles from the RapidRadio team.",
};

const categories = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];

export default function RFIDJournalPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 border-b border-slate-800/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/6 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-6">
              <span className="w-8 h-px bg-sky-400" /> RFID Journal <span className="w-8 h-px bg-sky-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Learn RFID.
              <span className="gradient-text block">Stay Updated.</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              RapidRadio recognises that RFID is an emerging space with many unknown
              parameters. Our journal provides clear, practical answers to common RFID
              questions gathered from multiple reliable sources.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category pills */}
      <section className="py-6 border-b border-slate-800/40 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-700 text-slate-400 bg-slate-800/40"
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 0.08}>
              <BlogCard post={post} />
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
