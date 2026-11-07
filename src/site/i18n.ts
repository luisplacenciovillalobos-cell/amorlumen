import { DRAWERS, LANGS, T, type Drawer } from "./translations";

export type I18n = ReturnType<typeof createI18n>;

const EN = (T["en"] ??= {});

/** "placeholder:key,aria-label:key2" → [["placeholder","key"], ["aria-label","key2"]] */
function attrPairs(el: HTMLElement): [string, string][] {
  return (el.dataset["i18nAttr"] ?? "").split(",").map((pair) => {
    const [attr = "", k = ""] = pair.split(":").map((s) => s.trim());
    return [attr, k];
  });
}

/* Applies translations to the rendered page. English is read from the page itself. */
export function createI18n() {
  let lang = "en";
  let captured = false;

  function capture() {
    if (captured) return;
    captured = true;
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const k = el.dataset["i18n"] ?? "";
      if (!(k in EN)) EN[k] = el.innerHTML.trim();
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
      attrPairs(el).forEach(([attr, k]) => {
        if (!(k in EN)) EN[k] = el.getAttribute(attr) || "";
      });
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-split]").forEach((el) => {
      const k = el.dataset["i18nSplit"] ?? "";
      if (!(k in EN)) EN[k] = el.dataset["src"] || "";
    });
  }

  const t = (key: string): string => T[lang]?.[key] ?? EN[key] ?? key;

  function apply(next: string) {
    capture();
    lang = LANGS[next] ? next : "en";
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      el.innerHTML = t(el.dataset["i18n"] ?? "");
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
      attrPairs(el).forEach(([attr, k]) => el.setAttribute(attr, t(k)));
    });
    document.querySelectorAll<HTMLElement>("[data-i18n-split]").forEach((el) => {
      el.dataset["src"] = t(el.dataset["i18nSplit"] ?? "");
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
      const base = (l || "").toLowerCase().split("-")[0] ?? "";
      if (base === "pap" || base === "pa") return "pap";
      if (LANGS[base]) return base;
    }
    return LANGS[fallback] ? fallback : "en";
  }

  return {
    t,
    apply,
    initial,
    get lang() {
      return lang;
    },
    langInfo: (l: string) => LANGS[l] ?? { name: "English", code: "EN" },
    drawer: (kind: string): Drawer => (DRAWERS[lang]?.[kind] ?? DRAWERS["en"]?.[kind])!,
  };
}
