import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, infoHead } from "@/site/InfoPage";
import { ORG } from "@/site/agent";

const DESCRIPTION = "The terms for using the AmorLumen Foundation website.";

export const Route = createFileRoute("/terms")({
  head: () => infoHead("/terms", "Terms of use", DESCRIPTION),
  component: Terms,
});

function Terms() {
  return (
    <InfoPage title="Terms of use">
      <p className="info-meta">Last updated: 3 December 2026</p>

      <p>
        This website is run by {ORG.name}, {ORG.locality}, {ORG.country}. By using it you agree to
        these terms. If you have a question about them, email{" "}
        <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
      </p>

      <h2>About the content</h2>
      <p>
        The site describes our work and programs for general information. It is not medical,
        psychological or professional advice. If you or someone you know needs urgent help, contact
        local emergency services or a health professional.
      </p>

      <h2>Using our content</h2>
      <p>
        The texts, photos, logo and design on this site belong to {ORG.name} or to the people
        pictured, unless stated otherwise. You may share links to the site and quote short passages
        with credit. Please ask us before reusing photos, the logo or larger parts of the content.
      </p>

      <h2>Contact form</h2>
      <p>
        Please use the contact form honestly and respectfully. Do not send spam, abusive content or
        other people's personal details without their permission. How we handle what you send is
        explained in our <a href="/privacy">privacy notice</a>.
      </p>

      <h2>Donations</h2>
      <p>
        Donations are voluntary and made by bank transfer directly to our account, as shown on the
        homepage. The website itself does not process payments. For questions about a donation,
        contact us.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to social media and other websites. We are not responsible for their content or
        their policies.
      </p>

      <h2>Availability</h2>
      <p>
        We do our best to keep the site accurate and online, but we cannot guarantee that it is
        always available or error-free, and we may change it at any time.
      </p>

      <h2>Changes and applicable law</h2>
      <p>
        We may update these terms; the date above shows the latest version. These terms are governed
        by the laws of {ORG.country}.
      </p>
    </InfoPage>
  );
}
