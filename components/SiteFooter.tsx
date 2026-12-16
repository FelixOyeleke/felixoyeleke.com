import { site } from "@/lib/content";
import { SocialIcon, type SocialName } from "./SocialIcon";

const links: { name: SocialName; label: string; href: string }[] = [
  { name: "email", label: "Email", href: `mailto:${site.email}` },
  { name: "linkedin", label: "LinkedIn", href: site.linkedin },
  { name: "instagram", label: "Instagram", href: site.instagram },
  { name: "x", label: "X", href: site.x },
  { name: "threads", label: "Threads", href: site.threads },
  { name: "github", label: "GitHub", href: site.github },
  { name: "youtube", label: "YouTube", href: site.youtube },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <ul className="footer-links" aria-label="Contact and social profiles">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                title={link.label}
                aria-label={link.label}
                {...(link.name === "email" ? {} : { target: "_blank", rel: "noreferrer" })}
              >
                <SocialIcon name={link.name} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
