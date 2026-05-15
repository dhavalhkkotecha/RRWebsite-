"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Radio, ArrowRight, CheckCircle, Zap, Shield, Globe,
  BookOpen, Cpu, Tag, CreditCard, Package, ChevronRight,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ProductCard from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog-posts";

const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "10+", label: "Industries Served" },
  { value: "500+", label: "Projects Deployed" },
  { value: "3", label: "Frequency Bands" },
];

const industries = [
  { name: "Library & Education", icon: BookOpen },
  { name: "Access Control", icon: Shield },
  { name: "Healthcare", icon: Zap },
  { name: "Retail & Apparel", icon: Tag },
  { name: "Supply Chain", icon: Package },
  { name: "Manufacturing", icon: Cpu },
  { name: "Automotive", icon: Globe },
  { name: "Government", icon: CreditCard },
];

const featuredProducts = products.slice(0, 4);
const featuredPosts = blogPosts.slice(0, 3);

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/8 rounded-full blur-3xl" />
          <div className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.04) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              India&apos;s Trusted RFID Hardware Partner
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              RFID Solutions
              <span className="block gradient-text">Built for India.</span>
              <span className="block text-slate-300 text-3xl sm:text-4xl lg:text-5xl font-semibold mt-2">
                Trusted Worldwide.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg"
            >
              RapidRadio designs and delivers high-quality HF and UHF RFID hardware —
              readers, smart cards, OEM modules, tags, and evaluation kits — with full
              deployment support across 10+ industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/25 hover:shadow-sky-400/40 hover:-translate-y-0.5"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold text-sm transition-all"
              >
                Get a Quote
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-5 mt-10"
            >
              {["ISO 15693", "ISO 14443A", "EPC C1G2", "NFC Forum"].map((std) => (
                <div key={std} className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle className="w-3.5 h-3.5 text-sky-400" />
                  {std}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-80 h-80">
              {/* Animated rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-sky-500/20"
                  animate={{ scale: [1, 1.3 + i * 0.15], opacity: [0.5, 0] }}
                  transition={{ duration: 2.5, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}
                />
              ))}
              <div className="absolute inset-10 rounded-full bg-gradient-to-br from-sky-500/20 to-indigo-500/20 backdrop-blur-sm border border-sky-500/30 flex items-center justify-center">
                <Radio className="w-20 h-20 text-sky-400" />
              </div>
              {/* Orbiting dots */}
              {["HF", "UHF", "LF", "NFC"].map((label, i) => {
                const angle = (i / 4) * 2 * Math.PI;
                const x = 50 + 44 * Math.cos(angle);
                const y = 50 + 44 * Math.sin(angle);
                return (
                  <div
                    key={label}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-sky-400 shadow-lg">
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────── */}
      <section className="border-y border-slate-800/60 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 0.1} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{s.value}</div>
                <div className="text-sm text-slate-400">{s.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Mission ──────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider">
                <span className="w-8 h-px bg-sky-400" /> Our Story
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-snug">
                Born from Research.
                <span className="gradient-text block">Built for Industry.</span>
              </h2>
              <p className="text-slate-400 leading-relaxed">
                RapidRadio Solutions was spun off from an RFID project incubated at{" "}
                <span className="text-sky-400 font-medium">NirmaLabs</span>, the
                Technology Business Incubator at Nirma University Campus, Ahmedabad. With
                seed investment from Nirma University in 2007, we set out to bring
                world-class RFID hardware to the Indian market.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Today, a team of young, professional technologists at RapidRadio designs,
                develops, and deploys RFID solutions across more than 10 industries —
                making RFID adoption simpler and faster for our partners and customers
                throughout India and globally.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  { title: "Our Mission", text: "Make RFID implementation simpler and accessible — providing full support throughout every deployment." },
                  { title: "Our Vision", text: "Be the most preferred RFID hardware vendor globally, known for quality products and long-term customer relationships." },
                ].map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
                    <h4 className="text-sm font-semibold text-sky-400 mb-2">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-semibold text-sm transition-colors"
              >
                Learn more about us <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Cpu, title: "HF RFID", desc: "13.56 MHz readers, OEM modules and tags for short-range precision applications.", color: "sky" },
                { icon: Zap, title: "UHF RFID", desc: "865–867 MHz high-performance readers for long-range, high-throughput deployments.", color: "violet" },
                { icon: Shield, title: "Secure Tags", desc: "Mifare DESFire EV1 with AES-128 for high-security enterprise environments.", color: "indigo" },
                { icon: Package, title: "Eval Kits", desc: "Everything needed to prototype and validate your RFID application rapidly.", color: "sky" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-sky-500/30 transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-${item.color}-500/10 border border-${item.color}-500/20 flex items-center justify-center mb-3`}>
                    <item.icon className={`w-5 h-5 text-${item.color}-400`} />
                  </div>
                  <h4 className="font-semibold text-slate-100 text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────── */}
      <section className="py-24 bg-slate-900/20 border-y border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-sky-400" /> Products <span className="w-8 h-px bg-sky-400" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              RFID Hardware for Every Use Case
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              From compact OEM modules for embedded designs to high-performance desktop readers,
              RapidRadio has the right RFID hardware across LF, HF, and UHF frequencies.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featuredProducts.map((product, i) => (
              <AnimatedSection key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-sky-500/30 text-white text-sm font-semibold transition-all"
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Industries ───────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-sky-400" /> Industries <span className="w-8 h-px bg-sky-400" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              10+ Industries. One RFID Partner.
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Our indigenously developed RFID hardware has been deployed across a wide range
              of industries throughout India.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {industries.map((industry, i) => (
              <AnimatedSection key={industry.name} delay={i * 0.07}>
                <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-slate-900/50 border border-slate-800/60 hover:border-sky-500/30 transition-colors text-center group">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center group-hover:bg-sky-500/20 transition-colors">
                    <industry.icon className="w-5 h-5 text-sky-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                    {industry.name}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-900/20 border-y border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
                <span className="w-8 h-px bg-sky-400" /> RFID Journal
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Learn RFID. Stay Updated.
              </h2>
            </div>
            <Link
              href="/rfid-journal"
              className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-semibold text-sm transition-colors"
            >
              All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPosts.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.1}>
                <BlogCard post={post} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="relative p-12 rounded-3xl bg-gradient-to-br from-sky-500/10 to-indigo-500/10 border border-sky-500/20 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent" />
              <div className="relative">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Ready to deploy RFID?
                </h2>
                <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
                  Talk to our team. We&apos;ll recommend the right product, provide
                  evaluation hardware, and support you through every step of deployment.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold transition-all shadow-lg shadow-sky-500/30 hover:-translate-y-0.5"
                  >
                    Contact Our Team <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/products?category=evaluation-kits"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all"
                  >
                    Get an Eval Kit
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
