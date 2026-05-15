import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact RapidRadio Solutions — get a product quote, technical support, or partnership enquiry.",
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 border-b border-slate-800/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-6">
              <span className="w-8 h-px bg-sky-400" /> Contact <span className="w-8 h-px bg-sky-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Let&apos;s Talk RFID
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Have a project in mind? Need a product quote or technical advice?
              Our team is ready to help you deploy the right RFID solution.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* Contact Info */}
          <AnimatedSection direction="left">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white mb-1">Registered Office</div>
                      <address className="not-italic text-sm text-slate-400 leading-relaxed">
                        B305 &amp; B404, Satyamev I<br />
                        Opp. Gujarat High Court<br />
                        Sarkhej Gandhinagar Highway<br />
                        Ahmedabad – 380 060, Gujarat, India
                      </address>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white mb-1">Phone</div>
                      <a href="tel:+919909786160" className="text-sm text-sky-400 hover:text-sky-300 transition-colors">
                        +91 99097 86160
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white mb-2">Email</div>
                      <div className="space-y-2">
                        {[
                          { label: "General Enquiries", email: "reachus@rapidradio.co.in" },
                          { label: "Sales", email: "techsales@rapidradio.co.in" },
                          { label: "Partners", email: "partners@rapidradio.co.in" },
                          { label: "Careers", email: "joinus@rapidradio.co.in" },
                        ].map((c) => (
                          <div key={c.email}>
                            <span className="text-xs text-slate-500">{c.label}: </span>
                            <a
                              href={`mailto:${c.email}`}
                              className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
                            >
                              {c.email}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white mb-1">Business Hours</div>
                      <div className="text-sm text-slate-400">
                        Mon – Fri: 9:00 AM – 6:00 PM IST<br />
                        Sat: 9:00 AM – 1:00 PM IST
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { label: "LinkedIn", href: "https://in.linkedin.com/company/rapidradio" },
                    { label: "Facebook", href: "https://www.facebook.com/rapidradiorfid/" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-sky-500/40 text-slate-400 hover:text-sky-400 text-sm transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="right">
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <h2 className="text-xl font-bold text-white mb-6">Send Us a Message</h2>
              <form
                action="mailto:reachus@rapidradio.co.in"
                method="get"
                encType="text/plain"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2" htmlFor="name">
                      Full Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2" htmlFor="company">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Company name"
                      className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2" htmlFor="email">
                    Email Address <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2" htmlFor="subject">
                    Subject <span className="text-sky-400">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-sky-500/60 transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="product-quote">Product Quote / Pricing</option>
                    <option value="technical-support">Technical Support</option>
                    <option value="evaluation-kit">Evaluation Kit Request</option>
                    <option value="partnership">Partnership / Distribution</option>
                    <option value="custom-hardware">Custom Hardware Design</option>
                    <option value="general">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2" htmlFor="message">
                    Message <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="body"
                    required
                    rows={5}
                    placeholder="Tell us about your project or requirement…"
                    className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/25 hover:shadow-sky-400/40"
                >
                  Send Message
                </button>

                <p className="text-xs text-slate-500 text-center">
                  We typically respond within 1 business day.
                </p>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
