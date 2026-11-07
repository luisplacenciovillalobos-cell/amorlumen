import { DRAWERS, LANGS, T } from "./translations";

export type I18n = ReturnType<typeof createI18n>;

/* Applies translations to the rendered page. English is read from the page itself. */
export function createI18n() {
  let lang = "en";
  let captured = false;

  function capture() {
    if (captured) return;
    captured = true;
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n!;
      if (!(k in T.en)) T.en[k] = el.innerHTML.trim();
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr!.split(",").forEach((pair) => {
        const [attr, k] = pair.split(":").map((s) => s.trim());
        if (!(k in T.en)) T.en[k] = el.getAttribute(attr) || "";
      });
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-split]").forEach((el) => {
      const k = el.dataset.i18nSplit!;
      if (!(k in T.en)) T.en[k] = el.dataset.src || "";
    });
  }

  const t = (key: string): string =>
    T[lang] && T[lang][key] != null ? T[lang][key] : T.en[key] != null ? T.en[key] : key;

  function apply(next: string) {
    capture();
    lang = LANGS[next] ? next : "en";
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18n!);
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr!.split(",").forEach((pair) => {
        const [attr, k] = pair.split(":").map((s) => s.trim());
        el.setAttribute(attr, t(k));
      });
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-split]").forEach((el) => {
      el.dataset.src = t(el.dataset.i18nSplit!);
    });
    try {
      localStorage.setItem("al-lang", lang);
    } catch {
      /* storage unavailable */
    }
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang } }));
  }

  function initial(fallback: string) {
    try {
      const saved = localStorage.getItem("al-lang");
      if (saved && LANGS[saved]) return saved;
    } catch {
      /* storage unavailable */
    }
    for (const l of navigator.languages || [navigator.language || ""]) {
      const base = (l || "").toLowerCase().split("-")[0];
      if (base === "pap" || base === "pa") return "pap";
      if (LANGS[base]) return base;
    }
    return LANGS[fallback] ? fallback : "en";
  }

  return {
    LANGS,
    t,
    apply,
    initial,
    get lang() {
      return lang;
    },
    drawer: (kind: string) => (DRAWERS[lang] && DRAWERS[lang][kind]) || DRAWERS.en[kind],
  };
}
