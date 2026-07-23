import Link from "next/link";

const COL1 = [
  { label: "About", href: "/about" },
  { label: "Journey", href: "/journey" },
  { label: "Education", href: "/education" },
  { label: "Insights", href: "/insights" },
];

const COL2 = [
  { label: "Current Work", href: "/current-work" },
  { label: "AIPF.Finance", href: "/aipf" },
  { label: "Consultation", href: "/consultation" },
  { label: "Contact", href: "/contact" },
];

const COL3 = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Admin", href: "/admin" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-white border-t border-[#ECE8E1]">
      <div className="container-wide py-16 md:py-20">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-xl font-semibold text-[#111111] hover:text-[#C8A03B] transition-colors block mb-5">
              Mehbubur Rahman Laskar
            </Link>
            <p className="text-sm text-[#666] leading-relaxed max-w-xs">
              Network Marketing Leader since 2000. Full-time Crypto Trader since 2023. Building digital finance literacy one conversation at a time.
            </p>
            <div className="mt-6 flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C8A03B] mt-1.5 shrink-0" />
              <p className="text-xs text-[#999] leading-relaxed">
                Currently working with{" "}
                <Link href="/aipf" className="text-[#C8A03B] hover:underline">
                  AIPF.Finance
                </Link>
              </p>
            </div>
          </div>

          {/* Nav columns */}
          {[
            { title: "Explore", links: COL1 },
            { title: "Work", links: COL2 },
            { title: "Legal", links: COL3 },
          ].map(({ title, links }) => (
            <div key={title}>
              <p className="label mb-5">{title}</p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-[#666] hover:text-[#111] transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-[#ECE8E1] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#999]">
            &copy; {year} Mehbubur Rahman Laskar. All rights reserved.
          </p>
          <p className="text-xs text-[#999] text-center sm:text-right max-w-md">
            Cryptocurrency and digital assets involve significant risk. All content is educational and does not constitute financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
