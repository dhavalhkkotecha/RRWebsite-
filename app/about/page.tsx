import type { Metadata } from "next";
import Link from "next/link";
import { Radio, Users, Target, Eye, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RapidRadio Solutions — spun off from NirmaLabs at Nirma University, now India's trusted RFID hardware partner with 15+ years of experience.",
};

const team = [
  {
    name: "Dhaval H. Kotecha",
    role: "Managing Director",
    bio: "Provides leadership and strategic direction at RapidRadio. Drives library automation and UHF RFID solutions across India.",
  },
];

const timeline = [
  { year: "2006", event: "RFID project incubated at NirmaLabs, Nirma University Campus, Ahmedabad" },
  { year: "2007", event: "RapidRadio Solutions Pvt. Ltd. incorporated. Seed funding from Nirma University." },
  { year: "2010", event: "First major library automation RFID deployment in Gujarat." },
  { year: "2015", event: "Expanded product range to UHF RFID readers and OEM modules." },
  { year: "2018", event: "Listed on Amazon India and IndiaMart. Products reach customers pan-India." },
  { year: "2022", event: "High-performance UHF reader RRUHFR03R launched with Impinj E710 chip." },
  { year: "2024", event: "15+ years of RFID expertise. 500+ projects across 10+ industries." },
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 border-b border-slate-800/60 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/6 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/6 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-6">
              <span className="w-8 h-px bg-sky-400" /> About Us <span className="w-8 h-px bg-sky-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              India&apos;s Trusted
              <span className="gradient-text block">RFID Hardware Partner</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
              RapidRadio Solutions was born from research, built by technologists, and
              is driven by a singular mission: making RFID technology accessible and
              deployable for every organisation in India and beyond.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <AnimatedSection direction="left">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-sky-400" /> Our Origin
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">
              From University Lab to National Deployment
            </h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                RapidRadio Solutions has been spun off from an RFID project that was
                incubated at <strong className="text-white">NirmaLabs</strong>, the
                Technology Business Incubator located at Nirma University Campus,
                Ahmedabad, Gujarat.
              </p>
              <p>
                The founders recognised that while RFID technology had enormous
                potential across Indian industries, the market lacked a reliable domestic
                supplier of quality RFID hardware with genuine technical depth and local
                support.
              </p>
              <p>
                With seed funding from Nirma University in 2007, a small team of young
                professional technologists set out to fill this gap — designing
                indigenously developed RFID hardware and building end-to-end deployment
                capabilities.
              </p>
              <p>
                Today, RapidRadio has executed projects in more than 10 different
                industries, supplied hardware to hundreds of organisations across India,
                and built a reputation for quality products, quick service, and long-term
                customer relationships.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right">
          {/* Timeline */}
          <div className="relative pl-8 border-l border-slate-800">
            {timeline.map((item, i) => (
              <div key={item.year} className="relative mb-8 last:mb-0">
                <div className="absolute -left-[calc(2rem+1px)] w-4 h-4 rounded-full bg-sky-500 border-2 border-[#0a0f1e] shadow-lg shadow-sky-500/30" />
                <AnimatedSection delay={i * 0.07}>
                  <div className="text-xs font-bold text-sky-400 mb-1">{item.year}</div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.event}</p>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                color: "sky",
                text: "RapidRadio intends to make the usage of RFID technology simpler for partners and customers, and to contribute to faster adoption of RFID in India. We deliver quality products and are committed to making RFID implementation easier by providing full support throughout the deployment phase.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                color: "indigo",
                text: "RapidRadio envisions bringing itself to a level where it is recognised as the most preferred hardware vendor in the Global RFID industry, in terms of quality products, quick service, and long-term relationships with customers.",
              },
            ].map((item) => (
              <AnimatedSection key={item.title}>
                <div className="h-full p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <div className={`w-12 h-12 rounded-xl bg-${item.color}-500/10 border border-${item.color}-500/20 flex items-center justify-center mb-5`}>
                    <item.icon className={`w-6 h-6 text-${item.color}-400`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
            <span className="w-8 h-px bg-sky-400" /> Leadership
          </div>
          <h2 className="text-3xl font-bold text-white">
            A Team of Dedicated Technologists
          </h2>
        </AnimatedSection>

        <div className="flex justify-center">
          {team.map((member) => (
            <AnimatedSection key={member.name}>
              <div className="w-72 p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-sky-500/20 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-9 h-9 text-sky-400" />
                </div>
                <h4 className="font-bold text-white mb-1">{member.name}</h4>
                <div className="text-xs font-semibold text-sky-400 mb-3">{member.role}</div>
                <p className="text-sm text-slate-400 leading-relaxed">{member.bio}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Contact Info Card */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative p-8 rounded-3xl bg-gradient-to-br from-sky-500/8 to-indigo-500/8 border border-sky-500/20 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: "Registered Office",
                lines: ["B305 & B404, Satyamev I", "Opp. Gujarat High Court", "Sarkhej Gandhinagar Highway", "Ahmedabad – 380 060, Gujarat"],
              },
              {
                icon: Phone,
                title: "Phone",
                lines: ["+91 99097 86160"],
                isLink: "tel:+919909786160",
              },
              {
                icon: Mail,
                title: "Email",
                lines: ["reachus@rapidradio.co.in", "techsales@rapidradio.co.in", "partners@rapidradio.co.in", "joinus@rapidradio.co.in"],
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-2">{item.title}</h4>
                  {item.lines.map((line) => (
                    <div key={line} className="text-sm text-slate-400">
                      {item.isLink ? (
                        <a href={item.isLink} className="hover:text-sky-400 transition-colors">{line}</a>
                      ) : line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <div className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/25"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
