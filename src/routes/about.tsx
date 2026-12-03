import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, infoHead } from "@/site/InfoPage";
import { IMPACT, ORG, PROGRAMS, TEAM } from "@/site/agent";

const DESCRIPTION =
  "Who AmorLumen Foundation is: a youth organization in Curaçao, founded in 2022 by Deveni Baloriano, helping young people aged 10–30 build self-worth, emotional awareness and resilience.";

export const Route = createFileRoute("/about")({
  head: () => infoHead("/about", "About us", DESCRIPTION, "AboutPage"),
  component: About,
});

function About() {
  return (
    <InfoPage
      title="About AmorLumen Foundation"
      lead="Every young person has a light worth finding. We help them discover that they are worthy of love, capable of growth, and responsible for the light they bring into their communities."
    >
      <p>
        {ORG.name} is a youth organization in {ORG.country} dedicated to{" "}
        <strong>self-love, personal growth and emotional awareness</strong>. We work in schools and
        communities so young people get the tools to understand themselves, build confidence and
        navigate life's challenges. The name joins <em>amor</em> (love) and <em>lumen</em> (light).
      </p>

      <h2>Our story</h2>
      <p>
        The idea began with founder {ORG.founder}'s own experiences and observations of what many
        young people on our island face: self-doubt, low self-worth, social pressure, and too few
        safe spaces to talk openly about emotional well-being.
      </p>
      <p>
        Deveni saw that young people weren't struggling because they lacked potential. They lacked
        the tools, guidance and support to understand themselves. Parents and educators, meanwhile,
        often have limited time and resources to give continuous emotional support.
      </p>
      <p>
        In {ORG.foundingYear}, during a Brand Management course, the vision took shape. What started
        as an idea to support individuals grew into a movement that reaches people through
        workshops, education and community engagement.
      </p>

      <h2>Our vision</h2>
      <p>{ORG.vision}</p>

      <h2>What we do</h2>
      <p>
        Interactive workshops for young people aged {ORG.ages}, in schools and community groups.
        Every session ends with concrete strategies they can use the same day. Our topics:
      </p>
      <ul>
        {PROGRAMS.map((p) => (
          <li key={p.name}>
            <strong>{p.name}:</strong> {p.summary}
          </li>
        ))}
      </ul>

      <h2>Our impact so far</h2>
      <ul>
        {IMPACT.map((s) => (
          <li key={s.when}>
            <strong>{s.when}:</strong> {s.text}
          </li>
        ))}
      </ul>

      <h2>The team</h2>
      <ul>
        {TEAM.map((m) => (
          <li key={m.name}>
            <strong>{m.name}</strong> — {m.roles.join(", ")}
          </li>
        ))}
      </ul>

      <p>
        Want us at your school or interested in partnering? <a href="/contact">Get in touch</a>.
      </p>
    </InfoPage>
  );
}
