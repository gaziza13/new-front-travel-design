import Link from "next/link"

const footerLinks = {
  product: {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "API", href: "#api" },
      { label: "Mobile App", href: "#app" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "Careers", href: "#careers" },
      { label: "Press", href: "#press" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Help Center", href: "#help" },
      { label: "Community", href: "#community" },
      { label: "Guides", href: "#guides" },
      { label: "Partners", href: "#partners" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Cookies", href: "#cookies" },
    ],
  },
}

const socialLinks = [
  { label: "Instagram", href: "#", icon: "IG" },
  { label: "Twitter", href: "#", icon: "X" },
  { label: "Telegram", href: "#", icon: "TG" },
  { label: "YouTube", href: "#", icon: "YT" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:pr-8">
              <Link href="/" className="inline-flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-2xl bg-primary-foreground flex items-center justify-center">
                  <span className="text-primary font-serif text-xl font-bold">S</span>
                </div>
                <span className="text-lg font-semibold">Bizben Sayahat</span>
              </Link>
              <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
                Intelligent travel planning platform with AI-powered assistant.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="h-10 w-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center text-xs font-medium hover:bg-primary-foreground/20 transition-colors"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold text-primary-foreground mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            {new Date().getFullYear()} Bizben Sayahat. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-primary-foreground/60">
              Made with love for travel
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
