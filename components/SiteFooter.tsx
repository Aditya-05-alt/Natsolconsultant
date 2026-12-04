import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import Logo from "@/components/Logo";
import { company } from "@/content/company";
import { navLinks } from "@/content/nav";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const socials = [
  { icon: faFacebookF, label: "Facebook", href: "#" },
  { icon: faXTwitter, label: "X", href: "#" },
  { icon: faLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: faInstagram, label: "Instagram", href: "#" },
  { icon: faYoutube, label: "YouTube", href: "#" },
] as const;

const legalLinks = [
  { label: "Terms & Conditions", href: "#contact" },
  { label: "Privacy Policy", href: "#contact" },
  { label: "Certifications", href: "#about" },
  { label: "Empanelments", href: "#about" },
] as const;

export default function SiteFooter() {
  const { contact, services } = company;

  return (
    <footer className="border-t border-geo-rule bg-white text-geo-muted">
      <div className={`${wrap} py-8 lg:py-10`}>
        <div className="mb-10 flex justify-center">
          <Logo
            variant="wide"
            className="h-20 w-[320px] sm:h-24 sm:w-[400px] lg:h-28 lg:w-[480px]"
          />
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Services */}
          <div>
            <h4 className="font-display text-base font-bold text-geo-obsidian">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#capabilities"
                    className="transition-colors hover:text-geo-teal"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About / Explore */}
          <div>
            <h4 className="font-display text-base font-bold text-geo-obsidian">
              About
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-geo-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-base font-bold text-geo-obsidian">
              Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-geo-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-1 text-xs leading-relaxed">
                {contact.corporateOffice}
              </li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="font-display text-base font-bold text-geo-obsidian">
              Subscribe
            </h4>
            <p className="mt-4 text-sm leading-relaxed">
              Stay informed on geological advisories, project updates, and
              Geo-Python training schedules from {company.shortName}.
            </p>
            <form
              className="mt-5 flex overflow-hidden rounded-full border border-geo-rule bg-geo-stone focus-within:border-geo-teal"
              action={`mailto:${contact.emails[1] ?? contact.emails[0]}`}
              method="get"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                name="body"
                required
                placeholder="Enter your e-mail"
                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-geo-obsidian outline-none placeholder:text-geo-muted"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-geo-ochre px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-geo-ochre-hover"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-geo-rule">
        <div
          className={`${wrap} flex flex-col items-center justify-between gap-4 py-4 sm:flex-row`}
        >
          <p className="text-sm text-geo-muted">
            © 2026 {company.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="text-geo-muted transition-colors hover:text-geo-teal"
              >
                <FontAwesomeIcon icon={s.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
