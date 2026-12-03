import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, infoHead } from "@/site/InfoPage";
import { ORG } from "@/site/agent";

const DESCRIPTION =
  "How the AmorLumen Foundation website handles personal data: what the contact form collects, who processes it, browser storage and your rights.";

export const Route = createFileRoute("/privacy")({
  head: () => infoHead("/privacy", "Privacy notice", DESCRIPTION),
  component: Privacy,
});

function Privacy() {
  const mail = <a href={`mailto:${ORG.email}`}>{ORG.email}</a>;
  return (
    <InfoPage
      title="Privacy notice"
      lead="We collect as little as we can, and only use it to reply to you."
    >
      <p className="info-meta">Last updated: 3 December 2026</p>

      <h2>Who we are</h2>
      <p>
        This website is run by {ORG.name}, {ORG.locality}, {ORG.country}. For any question about
        your data, email {mail}.
      </p>

      <h2>The contact form</h2>
      <p>
        When you send a message, we receive your{" "}
        <strong>name, email address, the topic you chose, your message</strong> and the language the
        site was shown in. We use this only to answer you and to follow up on your request (for
        example, planning a workshop). We do not sell it, and we do not add you to a mailing list.
      </p>
      <p>
        The message is delivered to our email inbox by an email delivery service (Resend, through
        Lovable's connector gateway), and our inbox is hosted by Google (Gmail). We keep messages
        for as long as we need them to handle your request and any follow-up.
      </p>
      <p>
        If you are under 16, please ask a parent, guardian or teacher before sending us personal
        details.
      </p>

      <h2>Cookies and browser storage</h2>
      <p>
        We do not use advertising or analytics cookies. The site stores two small settings in your
        browser (localStorage): your chosen language and light/dark mode. They never leave your
        device.
      </p>

      <h2>Other services</h2>
      <ul>
        <li>
          The site is hosted by Hostinger, whose servers keep standard technical logs (such as IP
          address and browser type) to run and protect the service.
        </li>
        <li>
          Fonts are loaded from Google Fonts, so your browser contacts Google's servers when the
          page opens.
        </li>
        <li>
          Links to Instagram, Facebook, LinkedIn and TikTok take you to those platforms, which have
          their own privacy policies.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask us what data we hold about you, ask us to correct it, or ask us to delete it.
        Email {mail} and we will respond as soon as we can.
      </p>

      <h2>Changes</h2>
      <p>If we change how we handle data, we will update this page and the date above.</p>
    </InfoPage>
  );
}
