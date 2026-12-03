/* Shared layout for the plain text pages (/about, /contact, /privacy, /terms).
   Unlike the homepage these are ordinary React pages in English only. */
import type { ReactNode } from "react";
import logo from "@/assets/amorlumen-logo.png";
import { ORG, SITE_URL, ldJson, pageJsonLd } from "./agent";

export const INFO_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/** head() for an info page: title, description, canonical and JSON-LD. */
export function infoHead(path: string, name: string, description: string, schemaType = "WebPage") {
  const title = `${name} — ${ORG.name}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}${path}` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: ldJson(pageJsonLd(path, name, description, schemaType)),
      },
    ],
  };
}

export function InfoPage({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <div className="info">
      <header className="info-top">
        <a href="/" className="info-brand" aria-label={`${ORG.name} home`}>
          <img src={logo} alt="" width={34} height={34} />
          <span>AmorLumen</span>
        </a>
        <a href="/#contact" className="btn info-cta">
          Invite us
        </a>
      </header>
      <main className="info-sheet">
        <article className="info-body">
          <a href="/" className="info-back">
            ← Back to the homepage
          </a>
          <h1>{title}</h1>
          {lead && <p className="info-lead">{lead}</p>}
          {children}
        </article>
      </main>
      <footer className="info-foot">
        <span>
          © {new Date().getFullYear()} {ORG.name} · {ORG.country}
        </span>
        <nav aria-label="Site">
          {INFO_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}
