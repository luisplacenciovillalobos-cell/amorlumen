/* =========================================================
   AmorLumen Foundation — site interactions
   Runs once in the browser after the page is on screen.
   ========================================================= */
import { SITE_CONFIG } from "./config";
import { sendContactMessage } from "./contact.functions";
import { createI18n } from "./i18n";
import { initLightField } from "./lightfield";
import type { AgentSubmitEvent } from "./webmcp";

export function initSite(signal: AbortSignal) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector(s) as T;
  const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
  const on = signal ? { signal } : undefined;
  const passive = { passive: true, signal } as AddEventListenerOptions;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
    timers.add(id);
    return id;
  };

  const I18N = createI18n();
  const LightField = initLightField($<HTMLCanvasElement>("#field"), signal);

  $("#year").textContent = String(new Date().getFullYear());
  $("#contact-email-text").innerHTML = SITE_CONFIG.contactEmail.replace("@", "<wbr>@"); // break before @ on narrow screens
  $<HTMLAnchorElement>("#contact-email-link").href = "mailto:" + SITE_CONFIG.contactEmail;

  // remember the English topic names so the email subject stays in English for the team
  $$<HTMLOptionElement>("#f-topic option").forEach((o) => { o.dataset["en"] = o.textContent || ""; });

  /* ---------- hero title: split into letters (^…^ = red letters) ---------- */
  const HEART_SVG =
    '<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  function splitHero() {
    let i = 0;
    $$(".hero-title .line").forEach((line) => {
      const src = line.dataset["src"] || "";
      line.textContent = "";
      let red = false;
      src.trim().split(/\s+/).forEach((w, wi) => {
        if (wi) line.appendChild(document.createTextNode(" "));
        const wrap = document.createElement("span");
        wrap.className = "word"; // keeps letters of one word together when the line wraps
        for (const ch of w) {
          if (ch === "^") { red = !red; continue; }
          const s = document.createElement("span");
          s.className = red ? "char v" : "char";
          s.style.setProperty("--i", String(i++));
          s.textContent = ch;
          s.setAttribute("aria-hidden", "true");
          // the brand's red V pops into a heart once the title has risen (see .heart in site.css)
          if (red && ch === "V") {
            s.classList.add("heart");
            s.insertAdjacentHTML("beforeend", HEART_SVG);
          }
          wrap.appendChild(s);
        }
        line.appendChild(wrap);
      });
    });
  }

  /* ---------- language ---------- */
  const langBtn = $("#lang-btn"), langMenu = $("#lang-menu"), langWrap = $("#lang");
  function setLangMenu(open: boolean) {
    langWrap.classList.toggle("open", open);
    langBtn.setAttribute("aria-expanded", String(open));
  }
  langBtn.addEventListener("click", (e) => { e.stopPropagation(); setLangMenu(!langWrap.classList.contains("open")); }, on);
  document.addEventListener("click", (e) => { if (!langWrap.contains(e.target as Node)) setLangMenu(false); }, on);
  $$("[data-lang]", langMenu).forEach((b) => b.addEventListener("click", () => {
    setLangMenu(false);
    if (b.dataset["lang"] !== I18N.lang) I18N.apply(b.dataset["lang"]!);
  }, on));
  document.addEventListener("i18n:change", (e) => {
    const l = (e as CustomEvent<{ lang: string }>).detail.lang;
    $("#lang-code").textContent = I18N.langInfo(l).code;
    $$("[data-lang]", langMenu).forEach((b) => b.setAttribute("aria-checked", String(b.dataset["lang"] === l)));
    splitHero();
    if (drawer.classList.contains("open")) renderDrawer(drawer.dataset["kind"]!);
    activeStage = -1; updateImpact();
    requestAnimationFrame(updateActive);
  }, on);

  /* ---------- light / dark ---------- */
  const root = document.documentElement, themeBtn = $("#theme-btn"), themeMeta = $('meta[name="theme-color"]');
  function syncTheme() {
    const light = root.dataset["theme"] === "light";
    themeBtn.setAttribute("aria-pressed", String(light));
    themeMeta?.setAttribute("content", light ? "#f4f0f0" : "#171315");
  }
  themeBtn.addEventListener("click", () => {
    const next = root.dataset["theme"] === "light" ? "dark" : "light";
    root.classList.add("theme-anim");
    root.dataset["theme"] = next;
    try { localStorage.setItem("al-theme", next); } catch { /* storage unavailable */ }
    syncTheme();
    later(() => root.classList.remove("theme-anim"), 600);
  }, on);
  syncTheme();

  /* ---------- impact story: scroll drives the light field ---------- */
  const impact = $("#projects"), stages = $$("#impact-stages .stage"), bars = $$("#impact-progress li");
  const numEl = $("#impact-num"), plusEl = $("#impact-plus"), countEl = $(".impact-count"), impactAnchor = $("#impact-anchor");
  let activeStage = -1, shownNum = 1, numAnim = 0;
  let swapTimer: ReturnType<typeof setTimeout> | undefined;
  function swapCount(apply: () => void) {
    clearTimeout(swapTimer);
    if (reduceMotion) { apply(); return; }
    countEl.classList.add("swapping");
    swapTimer = later(() => { apply(); countEl.classList.remove("swapping"); }, 150);
  }
  function animateNumber(to: number) {
    cancelAnimationFrame(numAnim);
    const from = shownNum, t0 = performance.now(), dur = reduceMotion ? 1 : 900;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shownNum = Math.round(from + (to - from) * e);
      numEl.textContent = String(shownNum);
      if (k < 1) numAnim = requestAnimationFrame(step);
    };
    numAnim = requestAnimationFrame(step);
  }
  function updateImpact() {
    const r = impact.getBoundingClientRect();
    const inView = r.top <= innerHeight * 0.5 && r.bottom >= innerHeight * 0.5;
    if (!inView) return;
    const p = Math.min(0.999, Math.max(0, -r.top / (r.height - innerHeight)));
    const idx = Math.floor(p * stages.length);
    LightField.set(stages[idx]?.dataset["shape"] ?? "drift", impactAnchor);
    if (idx === activeStage) return;
    activeStage = idx;
    stages.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    bars.forEach((b, i) => b.classList.toggle("on", i <= idx));
    const st = stages[idx]!;
    const wasWord = countEl.classList.contains("word");
    if (st.dataset["word"]) {
      cancelAnimationFrame(numAnim);
      swapCount(() => { countEl.classList.add("word"); numEl.textContent = st.dataset["word"]!; plusEl.textContent = ""; });
    } else if (wasWord) {
      swapCount(() => {
        countEl.classList.remove("word"); numEl.textContent = String(shownNum);
        plusEl.textContent = st.dataset["plus"] || "";
        animateNumber(+st.dataset["num"]!);
      });
    } else {
      plusEl.textContent = st.dataset["plus"] || "";
      animateNumber(+st.dataset["num"]!);
    }
  }

  /* ---------- nav: hide on scroll down, sliding indicator ---------- */
  const nav = $("#nav"), indicator = $("#nav-indicator");
  const pathTrack = $("#path-track"), pathSteps = $$(".path-step");
  let lastY = 0;
  function moveIndicator(a: HTMLElement | null) {
    if (!a || innerWidth <= 900) { indicator.style.opacity = "0"; return; }
    const total = indicator.offsetWidth, left = a.offsetLeft, right = total - left - a.offsetWidth;
    indicator.style.opacity = "1";
    indicator.style.clipPath = `inset(0 ${right}px 0 ${left}px round 999px)`;
  }
  function onScroll() {
    const y = window.scrollY;
    const menuOpen = document.body.classList.contains("menu-open") || langWrap.classList.contains("open");
    nav.classList.toggle("hidden", y > lastY + 2 && y > 500 && !menuOpen);
    if (y < lastY - 2) nav.classList.remove("hidden");
    lastY = y;
    updateImpact();

    // pathway line fills as you scroll through it
    const r = pathTrack.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.2)));
    $(".path-line", pathTrack).style.setProperty("--p", String(p));
    pathSteps.forEach((s, idx) => s.classList.toggle("lit", p > idx / pathSteps.length + 0.05));
  }
  window.addEventListener("scroll", onScroll, passive);

  const links = $$<HTMLAnchorElement>(".nav-links a");
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")!));
  function updateActive() {
    const mid = innerHeight * 0.45;
    let current: HTMLElement | null = null;
    sections.forEach((s, i) => { if (s) { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) current = links[i] ?? null; } });
    links.forEach((a) => a.classList.toggle("active", a === current));
    moveIndicator(current);
  }
  window.addEventListener("scroll", updateActive, passive);
  window.addEventListener("resize", updateActive, on);
  links.forEach((a) => a.addEventListener("mouseenter", () => moveIndicator(a), on));
  $("#nav-links").addEventListener("mouseleave", updateActive, on);

  /* ---------- mobile menu ---------- */
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", String(open));
  }, on);
  links.forEach((a) => a.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
  }, on));

  /* ---------- reveal on scroll ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => revealObs.observe(el));

  /* ---------- program topics: one open at a time ---------- */
  const pillars = $$("#pillars .pillar");
  const stacked = () => innerWidth < 1024; // matches the stacked pillar layout in site.css
  const topicSelect = $<HTMLSelectElement>("#f-topic");
  function openPillar(target: HTMLElement) {
    pillars.forEach((p) => {
      const open = p === target ? !(stacked() && p.classList.contains("is-open")) : false;
      const changed = p.classList.contains("is-open") !== open;
      p.classList.toggle("is-open", open);
      $(".pillar-head", p).setAttribute("aria-expanded", String(open));
      if (changed && !stacked() && !reduceMotion) {
        // the title switches between vertical and horizontal; hide the jump with a short,
        // interruptible fade (a transition, so rapid clicks continue from the current value)
        const h = $("h3", p);
        h.style.transition = "none"; h.style.opacity = "0";
        void h.offsetWidth;
        h.style.transition = ""; h.style.opacity = "";
      }
    });
  }
  pillars.forEach((p) => {
    $(".pillar-head", p).addEventListener("click", () => {
      if (p.classList.contains("is-open") && !stacked()) return; // desktop: keep one open
      openPillar(p);
    }, on);
    $(".toggle", p).addEventListener("click", (e) => {
      if (p.classList.contains("is-open") && !stacked()) { e.stopPropagation(); openPillar(pillars[(pillars.indexOf(p) + 1) % pillars.length]!); }
    }, on);
  });
  $$(".pillar-cta, .donate [data-topic]").forEach((a) => a.addEventListener("click", () => { topicSelect.value = a.dataset["topic"]!; }, on));

  /* ---------- donate: copy the account number ---------- */
  const copyBtn = $<HTMLButtonElement>("#donate-copy");
  copyBtn.addEventListener("click", async () => {
    const value = copyBtn.dataset["copy"] ?? "";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // clipboard blocked (e.g. non-HTTPS): select the number so it can be copied by hand
      const sel = getSelection();
      const range = document.createRange();
      range.selectNodeContents($("#donate-acct"));
      sel?.removeAllRanges();
      sel?.addRange(range);
      return;
    }
    const label = copyBtn.firstElementChild as HTMLElement;
    label.textContent = I18N.t("don.copied");
    copyBtn.classList.add("done");
    later(() => { label.textContent = I18N.t("don.copy"); copyBtn.classList.remove("done"); }, 1800);
  }, on);

  /* ---------- belief flip cards ---------- */
  $$(".belief").forEach((card) => card.addEventListener("click", () => {
    const f = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", String(f));
  }, on));

  /* ---------- Youth / Partners drawer (content in translations.ts) ---------- */
  const drawer = $("#drawer"), backdrop = $("#drawer-backdrop");
  let lastFocus: HTMLElement | null = null;
  function renderDrawer(kind: string) {
    const d = I18N.drawer(kind);
    drawer.dataset["kind"] = kind;
    $("#drawer-eyebrow").textContent = d.eyebrow;
    $("#drawer-title").textContent = d.title;
    $("#drawer-intro").textContent = d.intro;
    let n = 0, html = "";
    d.groups.forEach((g) => {
      html += `<h4>${g.h}</h4>`;
      g.items.forEach(([b, s]) => {
        n++;
        html += `<div class="drawer-item" style="--i:${n}"><span class="n">${String(n).padStart(2, "0")}</span><div><b>${b}</b><span>${s}</span></div></div>`;
      });
    });
    html += `<a href="#contact" class="btn" data-topic="${d.topic}">${d.cta} <span class="arrow">→</span></a>`;
    $("#drawer-body").innerHTML = html;
  }
  function openDrawer(kind: string) {
    renderDrawer(kind);
    drawer.scrollTop = 0;
    lastFocus = document.activeElement as HTMLElement | null;
    drawer.classList.add("open"); backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    later(() => $("#drawer-close").focus(), 50);
  }
  function closeDrawer() {
    drawer.classList.remove("open"); backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocus?.focus();
  }
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => openDrawer(b.dataset["open"]!), on));
  $("#drawer-close").addEventListener("click", closeDrawer, on);
  backdrop.addEventListener("click", closeDrawer, on);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (drawer.classList.contains("open")) closeDrawer();
    setLangMenu(false);
  }, on);
  $("#drawer-body").addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>("[data-topic]");
    if (!a) return;
    topicSelect.value = a.dataset["topic"]!;
    closeDrawer();
  }, on);

  /* ---------- team: click a member to show them in the big card ---------- */
  const members = $$<HTMLElement>("[data-member]");
  const syncMember = (el: HTMLElement) => {
    const isLead = el.classList.contains("member-lead");
    el.setAttribute("aria-pressed", String(isLead));
    el.tabIndex = isLead ? -1 : 0;
  };
  members.forEach((el) => {
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", el.querySelector("h3")?.textContent ?? "");
    el.style.setProperty("view-transition-name", "member-" + el.dataset["member"]);
    syncMember(el);
  });
  const showMember = (picked: HTMLElement) => {
    const lead = $<HTMLElement>("[data-member].member-lead");
    if (!lead || picked === lead) return;
    const swap = () => {
      const list = picked.parentNode!, slot = picked.nextSibling;
      lead.replaceWith(picked);
      list.insertBefore(lead, slot);
      lead.classList.replace("member-lead", "member");
      picked.classList.replace("member", "member-lead");
      [lead, picked].forEach(syncMember);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    const done = !reduceMotion && doc.startViewTransition ? doc.startViewTransition(swap).finished : (swap(), Promise.resolve());
    done.finally(() => {
      const r = picked.getBoundingClientRect();
      if (r.top < 0 || r.top > innerHeight * 0.6) picked.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
  };
  members.forEach((el) => {
    el.addEventListener("click", () => showMember(el), on);
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      showMember(el);
    }, on);
  });

  /* ---------- contact form → email (Resend, via server function) ---------- */
  const form = $<HTMLFormElement>("#contact-form"), status = $("#form-status"), submit = $<HTMLButtonElement>("#f-submit");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const run = sendForm();
    // an AI agent submitted the form through WebMCP: hand it the outcome (see src/site/webmcp.ts)
    const ev = e as AgentSubmitEvent;
    if (ev.agentInvoked && typeof ev.respondWith === "function") ev.respondWith(run);
  }, on);
  async function sendForm(): Promise<string> {
    status.className = "form-status"; status.textContent = "";
    let ok = true;
    $$<HTMLInputElement>("[required]", form).forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest(".field")!.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { status.classList.add("err"); status.textContent = I18N.t("form.err"); return "Not sent: a name, a valid email address and a message are all required."; }
    const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
      const topic = form.elements.namedItem("topic") as HTMLSelectElement;
    if (field("_honey").value) return "Not sent."; // bot

    const topicEn = topic.options[topic.selectedIndex]?.dataset["en"] ?? topic.value;
    const replyTo = field("email").value.trim();
    submit.classList.add("loading"); submit.disabled = true;
    try {
      await sendContactMessage({
        data: {
          name: field("name").value.trim(),
          email: field("email").value.trim(),
          topic: topicEn,
          language: I18N.langInfo(I18N.lang).name,
          message: field("message").value.trim(),
        },
      });
      form.reset();
      status.classList.add("ok");
      const msg = I18N.t("form.ok").replace(/\s*♥\s*$/, "");
      status.innerHTML = `${msg} <span class="beat" aria-hidden="true">♥</span>`;
      LightField.pulse();
      return `Message sent. The AmorLumen team will reply to ${replyTo}.`;
    } catch {
      status.classList.add("err");
      status.innerHTML = `${I18N.t("form.fail")} <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a>.`;
      return `Not sent: something went wrong. Please email ${SITE_CONFIG.contactEmail} directly.`;
    } finally {
      submit.classList.remove("loading"); submit.disabled = false;
    }
  }
  $$(".field input, .field textarea", form).forEach((f) => f.addEventListener("input", () => f.closest(".field")!.classList.remove("invalid"), on));

  /* ---------- start ---------- */
  I18N.apply(I18N.initial(SITE_CONFIG.defaultLanguage)); // also splits the hero headline
  onScroll();
  updateActive();

  signal.addEventListener("abort", () => {
    revealObs.disconnect();
    cancelAnimationFrame(numAnim);
    timers.forEach(clearTimeout);
    document.body.classList.remove("menu-open");
    document.body.style.overflow = "";
  });
}
