import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Radio, Zap, Shield, Globe, Cpu } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "About RFID",
  description:
    "Learn what RFID is, how it works, the different frequency bands, and where it's used across industries.",
};

const frequencies = [
  {
    band: "LF",
    freq: "125 KHz",
    range: "Up to 10 cm",
    color: "amber",
    icon: Radio,
    pros: ["Works near metals & liquids", "Simple & low cost", "Widely deployed (legacy)"],
    cons: ["Very short read range", "Read-only (typically)", "Slow data rate"],
    uses: ["Animal tagging & microchipping", "Legacy access control", "Immobilisers (automotive)"],
  },
  {
    band: "HF",
    freq: "13.56 MHz",
    range: "Up to 1 m",
    color: "sky",
    icon: Zap,
    pros: ["NFC smartphone compatible", "Strong security options (DESFire AES)", "Read/write capable", "ISO library standard"],
    cons: ["Limited range vs UHF", "Affected by large metal surfaces"],
    uses: ["Library management", "Access control & smart cards", "NFC applications", "Healthcare patient tracking"],
  },
  {
    band: "UHF",
    freq: "865–867 MHz",
    range: "Up to 10 m",
    color: "violet",
    icon: Cpu,
    pros: ["Long read range", "High-speed bulk reading (100s/sec)", "Low tag cost at volume", "GS1 EPC standard"],
    cons: ["Affected by liquids & metals", "Requires careful antenna design", "Less secure than HF"],
    uses: ["Supply chain & logistics", "Retail inventory", "Asset tracking", "Vehicle access"],
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Tag is Attached",
    desc: "An RFID tag (chip + antenna) is attached to or embedded in the item being tracked. The tag stores a unique identifier and any additional data.",
  },
  {
    step: "02",
    title: "Reader Emits RF Field",
    desc: "An RFID reader continuously emits a radio frequency field. When a tag enters this field, the electromagnetic energy powers the passive tag's chip.",
  },
  {
    step: "03",
    title: "Tag Responds",
    desc: "The powered tag modulates the RF field to transmit its stored data back to the reader. This happens in milliseconds — multiple tags can respond simultaneously.",
  },
  {
    step: "04",
    title: "Data is Processed",
    desc: "The reader passes the tag data to middleware software, which filters and routes it to business applications — ERP, WMS, library system, access control panel, etc.",
  },
];

export default function AboutRFIDPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-24 border-b border-slate-800/60 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-sky-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-6">
              <span className="w-8 h-px bg-sky-400" /> About RFID <span className="w-8 h-px bg-sky-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              What is RFID?
              <span className="gradient-text block">Everything You Need to Know</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
              RFID (Radio Frequency Identification) is an auto-identification technology
              used for tracking items with a tag attached to them that sends data to
              readers through radio waves. Tags make items communicate their identity,
              activity, location, and stored data — wirelessly, without line-of-sight.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-4">How RFID Works</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            An RFID system has three layers: tags, readers, and software. Here&apos;s how they work together.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorks.map((step, i) => (
            <AnimatedSection key={step.step} delay={i * 0.1}>
              <div className="relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 h-full">
                <div className="text-5xl font-black text-slate-800 mb-4 leading-none">{step.step}</div>
                <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-sky-400" />
                <h3 className="font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* RFID vs Barcode */}
      <section className="py-16 bg-slate-900/20 border-y border-slate-800/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white">RFID vs. Barcodes</h2>
          </AnimatedSection>
          <AnimatedSection>
            <div className="overflow-x-auto rounded-2xl border border-slate-800/60 bg-slate-900/40">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left px-6 py-4 text-slate-300 font-semibold">Feature</th>
                    <th className="text-left px-6 py-4 text-sky-400 font-semibold">RFID</th>
                    <th className="text-left px-6 py-4 text-slate-400 font-semibold">Barcode</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Line-of-sight required", "No", "Yes"],
                    ["Multiple item scan", "Yes — hundreds/second", "No — one at a time"],
                    ["Read/write capability", "Yes (typically)", "Read-only"],
                    ["Typical read range", "Up to 10 m (UHF)", "< 30 cm"],
                    ["Works through packaging", "Yes (non-metallic)", "No"],
                    ["Tag durability", "High — no label to scratch", "Low — label degrades"],
                    ["Tag cost", "Moderate (HF) to Low (UHF vol.)", "Very low"],
                  ].map(([feature, rfid, barcode], i) => (
                    <tr key={feature} className={`border-b border-slate-800/60 last:border-b-0 ${i % 2 !== 0 ? "bg-slate-800/20" : ""}`}>
                      <td className="px-6 py-3.5 text-slate-300 font-medium">{feature}</td>
                      <td className="px-6 py-3.5 text-sky-400">{rfid}</td>
                      <td className="px-6 py-3.5 text-slate-400">{barcode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Frequency bands */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-4">RFID Frequency Bands</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            The frequency band determines the read range, speed, and material performance of an RFID system.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {frequencies.map((f, i) => (
            <AnimatedSection key={f.band} delay={i * 0.1}>
              <div className={`h-full rounded-2xl border bg-slate-900/60 overflow-hidden border-${f.color}-500/20`}>
                <div className={`px-6 py-5 bg-${f.color}-500/10 border-b border-${f.color}-500/20 flex items-center justify-between`}>
                  <div>
                    <div className={`text-2xl font-black text-${f.color}-400`}>{f.band}</div>
                    <div className="text-sm text-slate-400">{f.freq}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Typical Range</div>
                    <div className={`text-sm font-bold text-${f.color}-300`}>{f.range}</div>
                  </div>
                </div>
                <div className="p-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Advantages</h4>
                    <ul className="space-y-1.5">
                      {f.pros.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className={`w-1.5 h-1.5 rounded-full bg-${f.color}-400 mt-1.5 shrink-0`} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Limitations</h4>
                    <ul className="space-y-1.5">
                      {f.cons.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Common Uses</h4>
                    <ul className="space-y-1.5">
                      {f.uses.map((u) => (
                        <li key={u} className="text-sm text-slate-400">• {u}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA to Journal */}
      <section className="py-16 border-t border-slate-800/40 bg-slate-900/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Globe className="w-12 h-12 text-sky-400 mx-auto mb-5" />
            <h2 className="text-2xl font-bold text-white mb-4">
              Want to go deeper?
            </h2>
            <p className="text-slate-400 mb-8">
              Our RFID Journal has in-depth articles on library automation, HF vs UHF
              comparison, access control, manufacturing asset tracking, and RFID standards.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/rfid-journal"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/25"
              >
                Browse RFID Journal <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm transition-all"
              >
                View FAQs
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
