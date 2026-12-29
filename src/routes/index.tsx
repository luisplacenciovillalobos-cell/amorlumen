import { createFileRoute } from "@tanstack/react-router";
import { memo, useEffect, type CSSProperties } from "react";

// Import the real image files so Vite bundles them into the build. The
// *.asset.json manifests point at /__l5e/... URLs that only resolve on Lovable
// hosting, not on Hostinger.
import logo from "@/assets/amorlumen-logo.png";
import photoDeveni from "@/assets/team/deveni.jpg";
import photoChidubem from "@/assets/team/chidubem.jpg";
import photoLuis from "@/assets/team/luis.jpg";
import photoDhanee from "@/assets/team/dhanee.jpg";
import photoNathaniel from "@/assets/team/nathaniel.jpg";
import photoKyana from "@/assets/team/kyana.jpg";
import photoChandler from "@/assets/team/chandler.jpg";
import photoDeshawn from "@/assets/team/deshawn.jpg";
import { initSite } from "@/site/interactions";
import { SITE_URL, homeJsonLd, ldJson } from "@/site/agent";
import { CONTACT_TOOL, WEBMCP_BOOTSTRAP } from "@/site/webmcp";

const TITLE = "AmorLumen Foundation — Creating a LoVing World | Curaçao";
const DESCRIPTION =
  "AmorLumen Foundation helps young people in Curaçao (ages 10–30) build self-worth, emotional awareness and resilience through interactive workshops in schools and communities.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "AmorLumen Foundation" },
      {
        property: "og:description",
        content: "Creating a LoVing World — one young person discovering their light at a time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AmorLumen Foundation" },
      {
        name: "twitter:description",
        content: "Creating a LoVing World — one young person discovering their light at a time.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: "AmorLumen Foundation" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      // Markdown version and LLM summary for AI agents (served by src/agent-endpoints.ts)
      { rel: "alternate", type: "text/markdown", href: "/index.md" },
      { rel: "describedby", type: "text/plain", href: "/llms.txt" },
    ],
    scripts: [
      { type: "application/ld+json", children: ldJson(homeJsonLd(`${SITE_URL}${logo}`)) },
      // WebMCP tool for in-browser AI agents, registered before the app starts (src/site/webmcp.ts)
      { children: WEBMCP_BOOTSTRAP },
    ],
  }),
  component: Index,
});

function Index() {
  // The page markup is static; translations, the light field and every interaction
  // are applied to it in the browser once it is on screen.
  useEffect(() => {
    const ctrl = new AbortController();
    try {
      initSite(ctrl.signal);
    } catch (err) {
      // e.g. no canvas in a headless browser: keep the (server-rendered) page instead of the error screen
      console.error(err);
    }
    return () => ctrl.abort();
  }, []);
  return <SiteMarkup />;
}

/* Never re-renders: the browser scripts own this DOM after the first paint. */
const SiteMarkup = memo(function SiteMarkup() {
  return (
    <>
      {/* The field of light that lives behind the whole page */}
      <canvas id="field" aria-hidden="true"></canvas>

      {/* ============ NAV — floating pill ============
           Text marked data-i18n="key" is translated by src/site/translations.ts (English is read from this page). */}
      <header className="nav" id="nav">
        <a href="#top" className="brand" aria-label="AmorLumen Foundation home">
          <img src={logo} alt="" />
          <span>AmorLumen</span>
        </a>
        <nav className="nav-links" id="nav-links" aria-label="Main">
          <span className="nav-indicator" id="nav-indicator" aria-hidden="true"></span>
          <a href="#about" data-i18n="nav.about">Who we are</a>
          <a href="#team" data-i18n="nav.team">Team</a>
          <a href="#involve" data-i18n="nav.involve">Get involved</a>
          <a href="#projects" data-i18n="nav.impact">Impact</a>
          <a href="#donate" data-i18n="nav.donate">Donate</a>
          <a href="#contact" data-i18n="nav.contact">Contact</a>
        </nav>
        <div className="nav-tools">
          <div className="lang" id="lang">
            <button className="tool-btn lang-btn" id="lang-btn" aria-haspopup="true" aria-expanded="false" aria-controls="lang-menu" aria-label="Language" data-i18n-attr="aria-label:ui.lang">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/></svg>
              <span id="lang-code">EN</span>
            </button>
            <ul className="lang-menu" id="lang-menu" role="menu">
              <li role="none"><button role="menuitemradio" data-lang="pap" lang="pap">Papiamentu</button></li>
              <li role="none"><button role="menuitemradio" data-lang="en" lang="en">English</button></li>
              <li role="none"><button role="menuitemradio" data-lang="es" lang="es">Español</button></li>
              <li role="none"><button role="menuitemradio" data-lang="nl" lang="nl">Nederlands</button></li>
            </ul>
          </div>
          <button className="tool-btn theme-btn" id="theme-btn" aria-label="Switch light/dark mode" data-i18n-attr="aria-label:ui.theme">
            <svg className="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
            <svg className="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>
          </button>
        </div>
        <a href="#contact" className="btn nav-cta" data-i18n="nav.cta">Invite us</a>
        <button className="burger" id="burger" aria-label="Open menu" data-i18n-attr="aria-label:ui.menu" aria-expanded="false"><span></span><span></span></button>
      </header>

      <main id="top">

        {/* ============ 1. HERO — the logo, drawn in light ============ */}
        <section className="s-hero dark" data-scene="logo" aria-label="Welcome">
          <div className="hero-grid">
            <div className="hero-copy">
              {/* ^…^ marks the red letters (the brand's red V in "LoVing") */}
              <h1 className="hero-title" aria-label="Creating a LoVing World" data-i18n-attr="aria-label:hero.aria">
                <span className="line" data-i18n-split="hero.l1" data-src="Creating a"></span>
                <span className="line" data-i18n-split="hero.l2" data-src="Lo^V^ing"></span>
                <span className="line" data-i18n-split="hero.l3" data-src="World."></span>
              </h1>
              <p className="hero-lead" data-i18n="hero.lead">We help young people discover that they are <strong>worthy of loVe</strong>, capable of growth, and responsible for the light they bring into their communities.</p>
              <div className="hero-actions">
                <a href="#about" className="btn"><span data-i18n="hero.cta">Discover our story</span> <span className="arrow">→</span></a>
                <a href="#involve" className="text-link" data-i18n="nav.involve">Get involved</a>
              </div>
            </div>
            <div className="hero-stage">
              <div className="anchor" data-anchor></div>
              <p className="stage-caption" data-i18n="hero.caption">Move your cursor through the light</p>
            </div>
          </div>
          <div className="hero-foot">
            <div><b>2022</b><span data-i18n="hero.f1">Founded in Curaçao</span></div>
            <div><b>10–30</b><span data-i18n="hero.f2">Ages we work with</span></div>
            <div><b>500+</b><span data-i18n="hero.f3">Students reached</span></div>
            <a href="#about" className="scroll-cue" aria-label="Scroll to content"><i></i></a>
          </div>
        </section>

        {/* ============ SHEET A — Who we are ============ */}
        <div className="sheet">
          <section className="about" id="about">
            <div className="container">
              <div className="about-grid">
                <div>
                  <span className="sec-label reveal"><b>01</b><i></i><span data-i18n="nav.about">Who we are</span></span>
                  <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="about.title">Every young person has a <em>light</em> worth finding.</h2>
                  <p className="lead reveal" style={{ "--d": ".12s" } as CSSProperties} data-i18n="about.lead">AmorLumen Foundation is a youth organization in Curaçao dedicated to <strong>self-loVe, personal growth and emotional awareness</strong>. We work in schools and communities so young people get the tools to understand themselves, build confidence and navigate life's challenges.</p>
                  <div className="about-body">
                    <p className="reveal" data-i18n="about.p1">The idea began with founder Deveni Baloriano's own experiences and observations of what many young people on our island face: self-doubt, low self-worth, social pressure, and too few safe spaces to talk openly about emotional well-being.</p>
                    <p className="reveal" data-i18n="about.p2">Deveni saw that young people weren't struggling because they lacked potential. They lacked the tools, guidance and support to understand themselves. Parents and educators, meanwhile, often have limited time and resources to give continuous emotional support.</p>
                    <p className="reveal" data-i18n="about.p3">In 2022, during a Brand Management course, the vision took shape. What started as an idea to support individuals grew into a movement that reaches people through workshops, education and community engagement.</p>
                  </div>
                </div>

                <aside className="founder-card reveal" style={{ "--d": ".15s" } as CSSProperties}>
                  <div className="name-split" aria-label="Amor plus Lumen">
                    <div><b>Amor</b><span data-i18n="founder.love">love</span></div>
                    <i>+</i>
                    <div><b>Lumen</b><span data-i18n="founder.light">light</span></div>
                  </div>
                  <p data-i18n="founder.p">Founded in 2022 by Deveni Baloriano, AmorLumen grew from one idea into a foundation reaching schools across Curaçao.</p>
                  <div className="inset-card">
                    <small data-i18n="founder.vision">Our vision</small>
                    <p data-i18n="founder.visionText">A LoVing World, where people choose compassion over judgment, connection over division and love over fear.</p>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <section className="beliefs" aria-label="Why it matters">
            <div className="container">
              <div className="beliefs-head">
                <div>
                  <span className="sec-label reveal"><b>02</b><i></i><span data-i18n="beliefs.label">Why it matters</span></span>
                  <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="beliefs.title">Moments become <em>beliefs.</em></h2>
                </div>
                <p className="reveal" style={{ "--d": ".12s" } as CSSProperties} data-i18n="beliefs.intro">At school, young people learn maths, languages and science, but very few are taught how to build self-worth or respond to failure. Tap a card to see what an everyday moment can turn into.</p>
              </div>
              <div className="belief-grid">
                <button className="belief reveal" aria-pressed="false">
                  <span className="face front"><small data-i18n="b.moment">The moment</small><span className="moment" data-i18n="b1.m">A disappointing grade</span><span className="hint" data-i18n="b.tap">Tap to flip ↻</span></span>
                  <span className="face back"><small data-i18n="b.become">Can become</small><span className="thought" data-i18n="b1.t">“I'm not smart enough.”</span><span className="hint" data-i18n="b.back">↻ Flip back</span></span>
                </button>
                <button className="belief reveal" style={{ "--d": ".06s" } as CSSProperties} aria-pressed="false">
                  <span className="face front"><small data-i18n="b.moment">The moment</small><span className="moment" data-i18n="b2.m">Rejection</span><span className="hint" data-i18n="b.tap">Tap to flip ↻</span></span>
                  <span className="face back"><small data-i18n="b.become">Can become</small><span className="thought" data-i18n="b2.t">“I'm not good enough.”</span><span className="hint" data-i18n="b.back">↻ Flip back</span></span>
                </button>
                <button className="belief reveal" style={{ "--d": ".12s" } as CSSProperties} aria-pressed="false">
                  <span className="face front"><small data-i18n="b.moment">The moment</small><span className="moment" data-i18n="b3.m">Comparison on social media</span><span className="hint" data-i18n="b.tap">Tap to flip ↻</span></span>
                  <span className="face back"><small data-i18n="b.become">Can become</small><span className="thought" data-i18n="b3.t">“Everyone else is doing better than me.”</span><span className="hint" data-i18n="b.back">↻ Flip back</span></span>
                </button>
                <button className="belief reveal" style={{ "--d": ".18s" } as CSSProperties} aria-pressed="false">
                  <span className="face front"><small data-i18n="b.moment">The moment</small><span className="moment" data-i18n="b4.m">Failure</span><span className="hint" data-i18n="b.tap">Tap to flip ↻</span></span>
                  <span className="face back"><small data-i18n="b.become">Can become</small><span className="thought" data-i18n="b4.t">“There's no point in trying.”</span><span className="hint" data-i18n="b.back">↻ Flip back</span></span>
                </button>
              </div>
              <p className="beliefs-foot reveal" data-i18n="beliefs.foot"><span>If these beliefs go unchallenged they become habits. Habits become lifestyles. Lifestyles shape futures.</span> That's why we believe <strong>prevention matters more than intervention.</strong></p>
            </div>
          </section>
        </div>

        {/* ============ PROGRAMS — dark, light drifts behind ============ */}
        <section className="approach dark" data-scene="drift" aria-label="Our programs">
          <div className="container">
            <div className="approach-intro">
              <div>
                <span className="sec-label reveal"><b>03</b><i></i><span data-i18n="prog.label">Our programs</span></span>
                <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="prog.title">Lasting change begins <em>from within.</em></h2>
              </div>
              <div className="reveal" style={{ "--d": ".12s" } as CSSProperties}>
                <p data-i18n="prog.intro">We design and deliver evidence-informed, highly interactive programs that equip young people with practical life skills <em>before</em> emotional, behavioural and social challenges become long-term barriers. Every session ends with concrete strategies they can use the same day.</p>
                <div className="age-badge" data-i18n="prog.age">For ages <b>10–30</b></div>
              </div>
            </div>

            {/* Program topics: click a card to open it. To add session details (duration, age group, format),
                 add another <li> to the .pillar-points list inside that topic (and to each language in src/site/translations.ts). */}
            <div className="pillars" id="pillars">
              <article className="pillar reveal is-open">
                <button className="pillar-head" aria-expanded="true" aria-controls="pb-1"><span className="num">01</span><h3 data-i18n="p1.t">Self-awareness</h3><span className="toggle" aria-hidden="true"></span></button>
                <div className="pillar-body" id="pb-1"><div>
                  <p className="pillar-lead" data-i18n="p1.lead">Understanding your own thoughts, emotions, behaviours and values. When young people truly understand their value, they make healthier decisions.</p>
                  <ul className="pillar-points"><li data-i18n="p1.a">Who am I, and what do I value?</li><li data-i18n="p1.b">How the way I think shapes how I see myself</li><li data-i18n="p1.c">Discovering my strengths</li></ul>
                  <a href="#contact" className="pillar-cta" data-topic="school"><span data-i18n="prog.book">Book this topic</span> <span>→</span></a>
                </div></div>
              </article>
              <article className="pillar reveal" style={{ "--d": ".05s" } as CSSProperties}>
                <button className="pillar-head" aria-expanded="false" aria-controls="pb-2"><span className="num">02</span><h3 data-i18n="p2.t">Emotional intelligence</h3><span className="toggle" aria-hidden="true"></span></button>
                <div className="pillar-body" id="pb-2"><div>
                  <p className="pillar-lead" data-i18n="p2.lead">Recognising, understanding and naming emotions, so young people learn to respond rather than react, and know that their emotions are valid.</p>
                  <ul className="pillar-points"><li data-i18n="p2.a">Understanding what I feel and why</li><li data-i18n="p2.b">Responding instead of reacting</li><li data-i18n="p2.c">Emotions are valid, and they can be managed</li></ul>
                  <a href="#contact" className="pillar-cta" data-topic="school"><span data-i18n="prog.book">Book this topic</span> <span>→</span></a>
                </div></div>
              </article>
              <article className="pillar reveal" style={{ "--d": ".1s" } as CSSProperties}>
                <button className="pillar-head" aria-expanded="false" aria-controls="pb-3"><span className="num">03</span><h3 data-i18n="p3.t">Resilience</h3><span className="toggle" aria-hidden="true"></span></button>
                <div className="pillar-body" id="pb-3"><div>
                  <p className="pillar-lead" data-i18n="p3.lead">Responding to failure and setbacks in constructive ways. A bad grade or a rejection is a moment, not an identity.</p>
                  <ul className="pillar-points"><li data-i18n="p3.a">Challenging “I'm not good enough” beliefs</li><li data-i18n="p3.b">Growing through setbacks</li><li data-i18n="p3.c">Finding purpose that keeps you going</li></ul>
                  <a href="#contact" className="pillar-cta" data-topic="school"><span data-i18n="prog.book">Book this topic</span> <span>→</span></a>
                </div></div>
              </article>
              <article className="pillar reveal" style={{ "--d": ".15s" } as CSSProperties}>
                <button className="pillar-head" aria-expanded="false" aria-controls="pb-4"><span className="num">04</span><h3 data-i18n="p4.t">Communication</h3><span className="toggle" aria-hidden="true"></span></button>
                <div className="pillar-body" id="pb-4"><div>
                  <p className="pillar-lead" data-i18n="p4.lead">Building healthy relationships and meaningful connections, and finding the confidence to speak up.</p>
                  <ul className="pillar-points"><li data-i18n="p4.a">Expressing what I think and feel</li><li data-i18n="p4.b">Healthy friendships and relationships</li><li data-i18n="p4.c">Connection over comparison</li></ul>
                  <a href="#contact" className="pillar-cta" data-topic="school"><span data-i18n="prog.book">Book this topic</span> <span>→</span></a>
                </div></div>
              </article>
              <article className="pillar reveal" style={{ "--d": ".2s" } as CSSProperties}>
                <button className="pillar-head" aria-expanded="false" aria-controls="pb-5"><span className="num">05</span><h3 data-i18n="p5.t">Personal responsibility</h3><span className="toggle" aria-hidden="true"></span></button>
                <div className="pillar-body" id="pb-5"><div>
                  <p className="pillar-lead" data-i18n="p5.lead">Recognising the impact you have on others, and taking responsibility for the light you bring into your family, school and community.</p>
                  <ul className="pillar-points"><li data-i18n="p5.a">My choices and their impact</li><li data-i18n="p5.b">Less dependence on outside approval</li><li data-i18n="p5.c">Sharing my light with others</li></ul>
                  <a href="#contact" className="pillar-cta" data-topic="school"><span data-i18n="prog.book">Book this topic</span> <span>→</span></a>
                </div></div>
              </article>
            </div>

            <div className="methods reveal" aria-label="How our sessions work">
              <span data-i18n="m1">Storytelling</span><span data-i18n="m2">Guided reflection</span><span data-i18n="m3">Group discussions</span><span data-i18n="m4">Experiential activities</span><span data-i18n="m5">Role-playing</span><span data-i18n="m6">Creative exercises</span><span data-i18n="m7">Practical action plans</span>
            </div>

            <div className="pathway">
              <span className="sec-label reveal"><b>03</b><i></i><span data-i18n="path.label">Long-term pathway</span></span>
              <h3 className="reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="path.title">Not a one-off workshop. A journey that grows with you.</h3>
              <div className="path-track" id="path-track">
                <div className="path-line"><i></i></div>
                <div className="path-step"><span className="dot"></span><small data-i18n="path.s1">Stage 01</small><h4 data-i18n="path.h1">Late primary school</h4><p data-i18n="path.p1">First conversations about emotions, self-worth and the light every child carries.</p></div>
                <div className="path-step"><span className="dot"></span><small data-i18n="path.s2">Stage 02</small><h4 data-i18n="path.h2">Secondary school</h4><p data-i18n="path.p2">Revisiting key concepts as students mature, deepening emotional skills during the years identity is formed.</p></div>
                <div className="path-step"><span className="dot"></span><small data-i18n="path.s3">Stage 03</small><h4 data-i18n="path.h3">Young adulthood</h4><p data-i18n="path.p3">Strengthening habits for lifelong well-being, purpose and positive influence in work and community.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ SHEET B — Team + Get involved ============ */}
        <div className="sheet">
          <section className="team" id="team">
            <div className="container">
              <div className="team-head">
                <div>
                  <span className="sec-label reveal"><b>04</b><i></i><span data-i18n="team.label">The team</span></span>
                  <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="team.title">The people behind <em>the light.</em></h2>
                </div>
                <p className="reveal" style={{ "--d": ".12s" } as CSSProperties} data-i18n="team.intro">A team that listens, learns and adapts every program to what young people actually need.</p>
              </div>

              <div className="team-layout">
                <article className="member-lead reveal" data-member="deveni">
                  <div className="avatar">DB<img src={photoDeveni} alt="Deveni Baloriano" loading="lazy" /></div>
                  <div>
                    <h3>Deveni Baloriano</h3>
                    <p className="role"><span data-i18n="team.founder">Founder</span>&nbsp;· <span>LoVing Leader</span></p>
                    <p className="bio" data-i18n="team.bioDeveni">“Let your kindness become someone's courage, your words become someone's strength, and your vision become a light for those who have forgotten their own.”</p>
                  </div>
                </article>

                <div className="member-list">
                  {/* Team members: clicking a card swaps it into the big card (see interactions.ts) */}
                  <article className="member reveal" data-member="chidubem" style={{ "--d": ".05s" } as CSSProperties}><div className="avatar">CS<img src={photoChidubem} alt="Chidubem Sanokho" loading="lazy" /></div><div><h3>Chidubem Sanokho</h3><p className="role"><span data-i18n="role.creator">Content Creator</span>&nbsp;· <span data-i18n="role.editor">Editor</span></p><p className="bio" data-i18n="team.bioChidubem">“I believe that potential exists in everyone. Sometimes, all it takes is a different perspective, a little encouragement and the courage to explore what is possible.”</p></div></article>
                  <article className="member reveal" data-member="luis" style={{ "--d": ".10s" } as CSSProperties}><div className="avatar">LP<img src={photoLuis} alt="Luis Placencio" loading="lazy" /></div><div><h3>Luis Placencio</h3><p className="role"><span data-i18n="role.presenter">Presenter</span>&nbsp;· <span data-i18n="role.initiator">Initiator</span>&nbsp;· <span data-i18n="role.pm">Project Manager</span></p><p className="bio" data-i18n="team.bioLuis">“I'm moved by change. I want to help create a future community that we all can be proud of. This starts by changing our mentalities.”</p></div></article>
                  <article className="member reveal" data-member="dhanee" style={{ "--d": ".15s" } as CSSProperties}><div className="avatar">DM<img src={photoDhanee} alt="Dhanee Martis" loading="lazy" /></div><div><h3>Dhanee Martis</h3><p className="role"><span data-i18n="role.notetaker">Notetaker</span></p><p className="bio" data-i18n="team.bioDhanee">I am an ambitious, kind-hearted, and determined young woman with a passion for personal growth, learning, and new experiences. I am a graduate in International Business Management from the University of Curaçao and currently work in the Business Banking Department at Maduro &amp; Curiel’s Bank (MCB), where I continue to develop my professional skills and knowledge.<br /><br />I believe in hard work, perseverance, and staying true to my values. My journey has taught me the importance of stepping outside my comfort zone, embracing challenges, and believing in myself even when things get difficult. I enjoy travelling, exploring new opportunities, spending time with loved ones, and growing both personally and professionally. Guided by my faith, I strive to become the best version of myself while making a positive impact on the people around me.<br /><br />“I have a kind heart, a determined mind, and a fearless spirit. I am always growing, always learning, and never giving up on the woman I am becoming.”</p></div></article>
                  <article className="member reveal" data-member="nathaniel" style={{ "--d": ".20s" } as CSSProperties}><div className="avatar">NL<img src={photoNathaniel} alt="Nathaniel de Lima" loading="lazy" /></div><div><h3>Nathaniel de Lima</h3><p className="role"><span data-i18n="role.initiator">Initiator</span>&nbsp;· <span data-i18n="role.creator">Content Creator</span>&nbsp;· <span data-i18n="role.editor">Editor</span></p><p className="bio" data-i18n="team.bioNathaniel">Nathaniel de Lima is the founder of Support System CW, a talented content creator and marketer who loves helping others achieve their goals. He balances humor, charisma, seriousness and professionalism, while aspiring to become a billionaire in the future.<br /><br />Bless up!</p></div></article>
                  <article className="member reveal" data-member="kyana" style={{ "--d": ".25s" } as CSSProperties}><div className="avatar">KL<img src={photoKyana} alt="Kyana Ling" loading="lazy" /></div><div><h3>Kyana Ling</h3><p className="role"><span data-i18n="role.presenter">Presenter</span>&nbsp;· <span data-i18n="role.initiator">Initiator</span>&nbsp;· <span data-i18n="role.finance">Financial Management</span></p><p className="bio" data-i18n="team.bioKyana">Someone once told me, “If you don't have love to give, how can you receive love?” Those words have stayed with me ever since.<br /><br />Now that my cup is full, it is time to fill the cups of others.</p></div></article>
                  <article className="member reveal" data-member="chandler" style={{ "--d": ".30s" } as CSSProperties}><div className="avatar">CM<img src={photoChandler} alt="Chandler Martis" loading="lazy" /></div><div><h3>Chandler Martis</h3><p className="role"><span data-i18n="role.presenter">Presenter</span>&nbsp;· <span data-i18n="role.initiator">Initiator</span></p><p className="bio" data-i18n="team.bioChandler">Chandler Martis is passionate about personal growth, meaningful connections, and empowering others. Driven by curiosity, ambition, and a desire to make a positive impact, he believes that success is not only measured by what we achieve but also by how we positively influence the lives of others.</p></div></article>
                  <article className="member reveal" data-member="deshawn" style={{ "--d": ".35s" } as CSSProperties}><div className="avatar">DC<img src={photoDeshawn} alt="Deshawn Clementina" loading="lazy" /></div><div><h3>Deshawn Clementina</h3><p className="role"><span data-i18n="role.initiator">Initiator</span>&nbsp;· <span data-i18n="role.creator">Content Creator</span></p><p className="bio" data-i18n="team.bioDeshawn">“I am charismatic, and at the same time I push young people, or anyone, to be better. I urge young people to protect themselves, because there is a lot of harm out there. That is why I joined this family: to reach young people more easily, as a young person myself.”</p></div></article>
                </div>
              </div>
            </div>
          </section>

          <section className="involve" id="involve">
            <div className="container">
              <span className="sec-label reveal"><b>05</b><i></i><span data-i18n="nav.involve">Get involved</span></span>
              <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="inv.title">Pick your door. <em>Share the light.</em></h2>

              <div className="doors">
                <button className="door youth reveal" data-open="youth" aria-haspopup="dialog">
                  <div><span className="tag" data-i18n="inv.youthTag">For young people · 10–30</span><h3 data-i18n="inv.youth">Youth</h3></div>
                  <div>
                    <p data-i18n="inv.youthP">Find out what an AmorLumen session feels like, what you'll take home, and how to bring us to your school or group.</p>
                    <span className="open-btn"><i>+</i><span data-i18n="inv.explore">Explore</span></span>
                  </div>
                </button>
                <button className="door partners reveal" style={{ "--d": ".08s" } as CSSProperties} data-open="partners" aria-haspopup="dialog">
                  <div><span className="tag" data-i18n="inv.partTag">Schools · Companies · Organizations</span><h3 data-i18n="inv.partners">Partners</h3></div>
                  <div>
                    <p data-i18n="inv.partP">Host a workshop, sponsor a school session, partner on CSR goals or support us with a donation.</p>
                    <span className="open-btn"><i>+</i><span data-i18n="inv.explore">Explore</span></span>
                  </div>
                </button>
              </div>

              {/* Donations: bank transfer details. To change the account, edit the <dd> values below. */}
              <div className="donate reveal" id="donate">
                <div className="donate-copy">
                  <span className="tag dark-tag" data-i18n="don.tag">Support our work</span>
                  <h3 data-i18n="don.title">Donate</h3>
                  <p data-i18n="don.p">Every donation helps us reach more young people in schools and communities across Curaçao. You can transfer directly to our bank account.</p>
                  <p className="donate-note" data-i18n="don.note">Please mention “Donation” and your name in the payment description.</p>
                  <a href="#contact" className="text-link" data-topic="donation" data-i18n="don.ask">Questions about donating? Contact us</a>
                </div>
                <dl className="bank">
                  <div><dt data-i18n="don.bank">Bank</dt><dd>MCB Curaçao</dd></div>
                  <div><dt data-i18n="don.holder">Account holder</dt><dd>AmorLumen Foundation</dd></div>
                  <div className="bank-acct">
                    <dt data-i18n="don.acct">Account number</dt>
                    <dd><span id="donate-acct">37376106</span>
                      <button type="button" className="copy-btn" id="donate-copy" data-copy="37376106"><span data-i18n="don.copy">Copy</span></button>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        </div>

        {/* ============ IMPACT — scroll story, every dot is a student ============ */}
        <section className="impact dark" id="projects" data-scene="story" aria-label="Our impact">
          <div className="impact-sticky">
            <div className="impact-grid">
              <div className="impact-copy">
                <span className="sec-label in"><b>06</b><i></i><span data-i18n="impact.label">Impact · every dot is a student</span></span>
                <div className="impact-count" aria-live="polite"><span id="impact-num">1</span><em id="impact-plus"></em></div>
                <div className="impact-stages" id="impact-stages">
                  <article className="stage is-active" data-shape="count:1" data-num="1">
                    <small>2022</small><h3 data-i18n="s1.h">One idea.</h3>
                    <p data-i18n="s1.p">It began with one person: Deveni Baloriano, noticing what young people in Curaçao were missing, and shaping a project around self-loVe.</p>
                  </article>
                  <article className="stage" data-shape="count:23" data-num="23">
                    <small data-i18n="s2.s">October 2023</small><h3 data-i18n="s2.h">The first classroom.</h3>
                    <p data-i18n="s2.p">23 students in a single session. The first step of a much larger vision.</p>
                  </article>
                  <article className="stage" data-shape="count:200" data-num="200" data-plus="+">
                    <small data-i18n="s3.s">School campaigns</small><h3 data-i18n="s3.h">A whole school at once.</h3>
                    <p data-i18n="s3.p">Large-scale campaigns reaching more than 200 students in a single visit, alongside small community sessions where deeper conversations happen.</p>
                  </article>
                  <article className="stage" data-shape="count:500" data-num="500" data-plus="+">
                    <small data-i18n="s4.s">Today</small><h3 data-i18n="s4.h">A movement across the island.</h3>
                    <p data-i18n="s4.p">Well over 500 students directly engaged through 10+ schools and youth organizations throughout Curaçao.</p>
                  </article>
                  <article className="stage" data-shape="heart" data-num="" data-word="LoVe">
                    <small data-i18n="s5.s">What's next</small><h3 data-i18n="s5.h">A LoVing World.</h3>
                    <p data-i18n="s5.p">Starting in Curaçao and growing through the Caribbean. When one person discovers their light, they inspire others to discover theirs.</p>
                  </article>
                </div>
              </div>
              <div className="impact-stage">
                <div className="anchor" data-anchor id="impact-anchor"></div>
              </div>
            </div>
            <ol className="impact-progress" id="impact-progress" aria-hidden="true">
              <li className="on"></li><li></li><li></li><li></li><li></li>
            </ol>
          </div>
        </section>

        {/* ============ SHEET C — Partners ============ */}
        <div className="sheet">
          <section className="partners-sec">
            <div className="container">
              <div className="partners-head">
                <div>
                  <span className="sec-label reveal"><b>07</b><i></i><span data-i18n="partners.label">Where we've been</span></span>
                  <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="partners.title">Schools &amp; organizations <em>we've worked with.</em></h2>
                </div>
                <article className="upcoming reveal" style={{ "--d": ".12s" } as CSSProperties}>
                  <span className="tag dark-tag" data-i18n="partners.planned">Planned</span>
                  <h3 data-i18n="partners.upH">Annual AmorLumen Impact Day &amp; charity walks</h3>
                  <p data-i18n="partners.upP">A flagship event showcasing results, stories and future goals, plus community walks promoting mental well-being and unity.</p>
                </article>
              </div>
              <ul className="partner-grid">
                <li className="partner reveal"><span className="mono">MC</span><span>Marnix College Rio Canario</span></li>
                <li className="partner reveal" style={{ "--d": ".04s" } as CSSProperties}><span className="mono">AD</span><span>Ancilla Domini VSBO</span></li>
                <li className="partner reveal" style={{ "--d": ".08s" } as CSSProperties}><span className="mono">SJ</span><span>St. Jozef VSBO</span></li>
                <li className="partner reveal" style={{ "--d": ".12s" } as CSSProperties}><span className="mono">TP</span><span>Triniteit Pierre Lauffer College</span></li>
                <li className="partner reveal" style={{ "--d": ".16s" } as CSSProperties}><span className="mono">FG</span><span>Fundashon Guia, Eduka i Forma</span></li>
                <li className="partner reveal"><span className="mono">SA</span><span>St. Albertus College</span></li>
                <li className="partner reveal" style={{ "--d": ".04s" } as CSSProperties}><span className="mono">SI</span><span>Skol Immanuel</span></li>
                <li className="partner reveal" style={{ "--d": ".08s" } as CSSProperties}><span className="mono">NS</span><span>New Song College</span></li>
                <li className="partner reveal" style={{ "--d": ".12s" } as CSSProperties}><span className="mono">JM</span><span>Johan Maurits</span></li>
                <li className="partner reveal" style={{ "--d": ".16s" } as CSSProperties}><span className="mono">+</span><span data-i18n="partners.more">And more schools &amp; youth organizations</span></li>
              </ul>
            </div>
          </section>
        </div>

        {/* ============ CONTACT — the light becomes a heart ============ */}
        <section className="contact dark" id="contact" data-scene="heart">
          <div className="container">
            <div className="contact-top">
              <div className="anchor heart-anchor" data-anchor></div>
              <span className="sec-label reveal"><b>08</b><i></i><span data-i18n="contact.label">Contact us</span></span>
              <h2 className="section-title reveal" style={{ "--d": ".06s" } as CSSProperties} data-i18n="contact.title">Let's light it up <em>together.</em></h2>
              <p className="contact-intro reveal" style={{ "--d": ".12s" } as CSSProperties} data-i18n="contact.intro">Want us at your school, interested in partnering, or just want to say hi? Send us a message and we'll get back to you.</p>
            </div>

            <div className="contact-grid">
              <ul className="contact-list">
                <li className="reveal"><a href="mailto:info@amorlumenfoundation.org" id="contact-email-link">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>
                  <span><small data-i18n="contact.email">Email</small><b id="contact-email-text">info<wbr />@amorlumenfoundation.org</b></span></a></li>
                <li className="reveal" style={{ "--d": ".1s" } as CSSProperties}><a href="https://www.instagram.com/amorlumenfoundation/" target="_blank" rel="noopener">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></span>
                  <span><small>Instagram</small><b>@amorlumenfoundation</b></span></a></li>
                <li className="reveal" style={{ "--d": ".12s" } as CSSProperties}><a href="https://www.facebook.com/share/1LdjSw7ncf/" target="_blank" rel="noopener">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v3.5H8V21h3.5v-7.5H14l.5-3.5h-3V7.8a1 1 0 0 1 1-1H15Z"/></svg></span>
                  <span><small>Facebook</small><b>AmorLumen Foundation</b></span></a></li>
                <li className="reveal" style={{ "--d": ".14s" } as CSSProperties}><a href="https://www.linkedin.com/posts/amorlumen_amorlumenfoundation-mentalhealthmatters-musicandmentalhealth-ugcPost-7520832591151869953-3HiR" target="_blank" rel="noopener">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5c0-2 1.3-3 2.7-3s2.3 1 2.3 3V17"/></svg></span>
                  <span><small>LinkedIn</small><b>AmorLumen</b></span></a></li>
                <li className="reveal" style={{ "--d": ".16s" } as CSSProperties}><a href="https://www.tiktok.com/@amorlumen" target="_blank" rel="noopener">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.3 5 4.5"/></svg></span>
                  <span><small>TikTok</small><b>@amorlumen</b></span></a></li>
                <li className="reveal" style={{ "--d": ".18s" } as CSSProperties}><a href="https://ocbn.org/member/cmxj9e689040tl90kbwinxz3j" target="_blank" rel="noopener">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/></svg></span>
                  <span><small>OCBN</small><b>AmorLumen Foundation</b></span></a></li>
                <li className="reveal" style={{ "--d": ".2s" } as CSSProperties}><div>
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
                  <span><small data-i18n="contact.based">Based in</small><b>Willemstad, Curaçao</b></span></div></li>
              </ul>

              <form className="form reveal" id="contact-form" style={{ "--d": ".08s" } as CSSProperties} noValidate toolname={CONTACT_TOOL.name} tooldescription={CONTACT_TOOL.description}>
                <h3 data-i18n="form.title">Send us a message</h3>
                <div className="row2">
                  <div className="field"><label htmlFor="f-name" data-i18n="form.name">Your name</label><input id="f-name" name="name" type="text" placeholder="Jane Doe" required autoComplete="name" toolparamdescription="The sender's name" /></div>
                  <div className="field"><label htmlFor="f-email" data-i18n="form.email">Email address</label><input id="f-email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" toolparamdescription="Email address the team should reply to" /></div>
                </div>
                <div className="field">
                  <label htmlFor="f-topic" data-i18n="form.topic">I'm reaching out about</label>
                  <select id="f-topic" name="topic" toolparamdescription="What the message is about">
                    <option value="school" data-i18n="form.o1">Invite AmorLumen to my school</option>
                    <option value="partner" data-i18n="form.o2">Partnership or sponsorship</option>
                    <option value="donation" data-i18n="form.o3">Donation</option>
                    <option value="question" data-i18n="form.o4">I'm a young person with a question</option>
                    <option value="other" data-i18n="form.o5">Something else</option>
                  </select>
                </div>
                <div className="field"><label htmlFor="f-msg" data-i18n="form.msg">Your message</label><textarea id="f-msg" name="message" placeholder="Tell us a bit about what you have in mind…" data-i18n-attr="placeholder:form.msgPh" required toolparamdescription="The message itself"></textarea></div>
                <input className="hp" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <button className="btn" type="submit" id="f-submit"><span className="label" data-i18n="form.send">Send message</span><span className="arrow">→</span><span className="spinner"></span></button>
                <p className="form-status" id="form-status" role="status" aria-live="polite"></p>
              </form>
            </div>
          </div>

          <footer className="footer">
            <div className="container">
              <div className="footer-big" aria-hidden="true">Amor<span>Lumen</span></div>
              <div className="footer-row">
                <span>© <span id="year"></span> AmorLumen Foundation · Curaçao</span>
                <span data-i18n="footer.tag">Creating a LoVing World, one light at a time.</span>
                <nav className="footer-links" aria-label="About, contact and legal">
                  <a href="/about" data-i18n="nav.about">Who we are</a>
                  <a href="/contact" data-i18n="nav.contact">Contact</a>
                  <a href="/privacy" data-i18n="footer.privacy">Privacy</a>
                  <a href="/terms" data-i18n="footer.terms">Terms</a>
                </nav>
                <a href="#top" className="to-top-btn" data-i18n="footer.top">Back to top ↑</a>
              </div>
            </div>
          </footer>
        </section>
      </main>

      {/* ============ DRAWER (Youth / Partners) ============ */}
      <div className="drawer-backdrop" id="drawer-backdrop"></div>
      <aside className="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" aria-hidden="true">
        <div className="drawer-head">
          <button className="drawer-close" id="drawer-close" aria-label="Close">✕</button>
          <span className="tag" id="drawer-eyebrow"></span>
          <h3 id="drawer-title"></h3>
          <p id="drawer-intro"></p>
        </div>
        <div className="drawer-body" id="drawer-body"></div>
      </aside>
    </>
  );
});
