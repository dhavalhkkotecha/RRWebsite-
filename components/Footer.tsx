import Link from "next/link";
import { Radio, MapPin, Phone, Mail, ExternalLink } from "lucide-react";

const footerLinks = {
  Products: [
    { label: "RFID Readers", href: "/products?category=rfid-readers" },
    { label: "OEM Modules", href: "/products?category=rfid-oem-modules" },
    { label: "Smart Cards", href: "/products?category=rfid-smart-cards" },
    { label: "RFID Tags", href: "/products?category=rfid-tags" },
    { label: "Wristbands & Tokens", href: "/products?category=rfid-wristbands" },
    { label: "Evaluation Kits", href: "/products?category=evaluation-kits" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "About RFID", href: "/about-rfid" },
    { label: "RFID Journal", href: "/rfid-journal" },
    { label: "FAQs", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">
                  Rapid<span className="text-sky-400">Radio</span>
                </span>
                <div className="text-[10px] text-slate-400 -mt-0.5">RFID Solutions</div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              RapidRadio Solutions Pvt. Ltd. — India's trusted RFID hardware partner.
              Spun off from an RFID project incubated at NirmaLabs, Nirma University.
              Delivering quality RFID products and end-to-end support across 10+ industries.
            </p>

            {/* Contact info */}
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>
                  B305 &amp; B404, Satyamev I, Opp. Gujarat High Court,
                  <br />
                  Sarkhej Gandhinagar Highway, Ahmedabad – 380 060, Gujarat
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="tel:+919909786160" className="hover:text-sky-400 transition-colors">
                  +91 99097 86160
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href="mailto:reachus@rapidradio.co.in"
                  className="hover:text-sky-400 transition-colors"
                >
                  reachus@rapidradio.co.in
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { label: "LinkedIn", href: "https://in.linkedin.com/company/rapidradio" },
                { label: "Facebook", href: "https://www.facebook.com/rapidradiorfid/" },
                { label: "YouTube", href: "https://www.youtube.com/watch?v=9LCOjAlmXrg" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-sky-500/20 border border-slate-700 hover:border-sky-500/50 text-slate-400 hover:text-sky-400 text-xs font-medium transition-all"
                >
                  {s.label} <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white font-semibold text-sm mb-4">{heading}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-sky-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {heading === "Company" && (
                <div className="mt-8">
                  <h3 className="text-white font-semibold text-sm mb-4">Contact Sales</h3>
                  <ul className="space-y-2">
                    {[
                      { label: "Sales", email: "techsales@rapidradio.co.in" },
                      { label: "Partners", email: "partners@rapidradio.co.in" },
                      { label: "Careers", email: "joinus@rapidradio.co.in" },
                    ].map((c) => (
                      <li key={c.email}>
                        <a
                          href={`mailto:${c.email}`}
                          className="text-sm text-slate-400 hover:text-sky-400 transition-colors"
                        >
                          {c.label}: {c.email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RapidRadio Solutions Pvt. Ltd. All rights reserved.</p>
          <p>
            Made in India · Spun off from{" "}
            <span className="text-slate-400">NirmaLabs, Nirma University</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
