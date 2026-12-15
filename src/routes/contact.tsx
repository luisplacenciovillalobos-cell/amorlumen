import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, infoHead } from "@/site/InfoPage";
import { CONTACT_TOPICS, ORG } from "@/site/agent";

const DESCRIPTION =
  "Contact AmorLumen Foundation in Willemstad, Curaçao: invite us to your school, partner with us, ask about donating, or just say hi.";

const SOCIAL = [
  {
    label: "Instagram",
    handle: "@amorlumenfoundation",
    href: "https://www.instagram.com/amorlumenfoundation/",
  },
  {
    label: "Facebook",
    handle: "AmorLumen Foundation",
    href: "https://www.facebook.com/share/1LdjSw7ncf/",
  },
  {
    label: "LinkedIn",
    handle: "AmorLumen",
    href: "https://www.linkedin.com/posts/amorlumen_amorlumenfoundation-mentalhealthmatters-musicandmentalhealth-ugcPost-7520832591151869953-3HiR",
  },
  { label: "TikTok", handle: "@amorlumen", href: "https://www.tiktok.com/@amorlumen" },
  { label: "OCBN", handle: "One Caribbean Business Network", href: "https://ocbn.org/member/cmxj9e689040tl90kbwinxz3j" },
];

export const Route = createFileRoute("/contact")({
  head: () => infoHead("/contact", "Contact", DESCRIPTION, "ContactPage"),
  component: Contact,
});

function Contact() {
  return (
    <InfoPage
      title="Contact us"
      lead="Want us at your school, interested in partnering, or just want to say hi? Send us a message and we'll get back to you."
    >
      <ul className="info-list">
        <li>
          <small>Email</small>
          <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
        </li>
        <li>
          <small>Contact form</small>
          <a href="/#contact">Send a message from the homepage</a>
        </li>
        <li>
          <small>Based in</small>
          <b>
            {ORG.locality}, {ORG.country}
          </b>
        </li>
        {SOCIAL.map((s) => (
          <li key={s.label}>
            <small>{s.label}</small>
            <a href={s.href} target="_blank" rel="noopener">
              {s.handle}
            </a>
          </li>
        ))}
      </ul>

      <h2>What you can reach out about</h2>
      <ul>
        {Object.values(CONTACT_TOPICS).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p>We work in Papiamentu, English, Spanish and Dutch, so write in whichever you prefer.</p>

      <h2>Donating</h2>
      <p>
        You can transfer directly to our bank account at {ORG.donation.bank} (account holder{" "}
        {ORG.donation.accountHolder}, account number {ORG.donation.accountNumber}).{" "}
        {ORG.donation.note}
      </p>
    </InfoPage>
  );
}
