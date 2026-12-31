import { siteConfig } from "@/lib/site-config";

/** Social links that have a configured URL (env vars may be empty). */
const socialLinks = Object.entries(siteConfig.social)
  .map(([network, url]) => ({ network, url }))
  .filter((link): link is { network: string; url: string } => link.url !== undefined);

/**
 * Site footer — phase 0 skeleton.
 * NAP values are placeholders until the real details are confirmed; they must
 * stay byte-for-byte identical across footer, schema, and GBP (rule 00 §6).
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-surface text-surface-base">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-heading text-lg font-bold">{siteConfig.brandName}</p>
            <p className="mt-1 text-sm text-surface-alt">
              Interior fitout approvals and fitout works — Dubai, United Arab Emirates
            </p>
          </div>

          {socialLinks.length > 0 && (
            <nav aria-label="Social media">
              <ul className="flex gap-4">
                {socialLinks.map(({ network, url }) => (
                  <li key={network}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-surface-alt underline decoration-accent-primary underline-offset-4 hover:text-surface-base"
                    >
                      {network.charAt(0).toUpperCase() + network.slice(1)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="mt-6 border-t border-rule-hairline pt-4 text-xs text-surface-alt">
          <p>{siteConfig.nap.legalName}</p>
          <p>{siteConfig.nap.address}</p>
          <p>
            <a href={`tel:${siteConfig.nap.phone.replace(/[^+\d]/g, "")}`} className="hover:text-surface-base">
              {siteConfig.nap.phone}
            </a>
          </p>
          <p className="mt-2">
            © {year} {siteConfig.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
