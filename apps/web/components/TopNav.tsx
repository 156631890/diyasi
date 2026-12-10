"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import type { SiteLang } from "@/lib/i18n";
import { alternatesFor, localeHref, localeSwitchHref } from "@/lib/locale-routes";
import { useSampleList } from "./SampleList";
import s from "./TopNav.module.css";

function Icon({ type }: { type: "search" | "bag" | "menu" | "close" }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">{type === "search" ? <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></> : type === "bag" ? <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M8 8V6a4 4 0 0 1 8 0v2" /></> : type === "menu" ? <path d="M3 7h18M3 12h18M3 17h18" /> : <path d="m6 6 12 12M6 18 18 6" />}</svg>;
}

const languageNames: Record<string, string> = {
  en: "English", es: "Español", ru: "Русский", fr: "Français", de: "Deutsch", it: "Italiano",
};

export default function TopNav({ initialLang }: { initialLang: SiteLang | "ru" }) {
  const pathname = usePathname();
  const languagePrefix = pathname.match(/^\/(es|ru|fr|de|it)(?:\/|$)/)?.[1];
  const locale = languagePrefix === "es" || languagePrefix === "ru" ? languagePrefix : "en";
  const t = (en: string, es: string, ru: string) => locale === "ru" ? ru : locale === "es" ? es : en;
  const local = (path: string) => localeHref(locale, path) ?? path;
  const languages: Record<string, string> = { ...alternatesFor(pathname) };
  for (const lang of ["en", "es", "ru"] as const) {
    const equivalent = localeSwitchHref(lang, pathname);
    if (equivalent) languages[lang] ??= equivalent;
  }
  const currentLanguage = languagePrefix ?? (initialLang === "zh" ? "en" : locale);
  const customization = local("/oem-odm");
  const minimumOrder = locale === "en" ? "/manufacturers/low-moq-underwear-manufacturer" : local("/low-moq");
  const links = [
    [local("/products"), t("Products", "Productos", "Каталог")],
    [customization, t("Private Label", "Marca propia", "Своя марка")],
    [minimumOrder, t("Low MOQ", "Pedido mínimo", "Мин. заказ")],
    ["/manufacturers", t("Manufacturing", "Fabricación (EN)", "Производство (EN)")],
    [local("/factory"), t("Factory", "Fábrica", "Фабрика")],
    ["/news", t("Insights", "Artículos (EN)", "Статьи (EN)")],
    [local("/contact"), t("Contact", "Contacto", "Контакты")],
  ];

  const [panel, setPanel] = useState<"navigation" | "search" | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const language = useRef<HTMLDetailsElement>(null);
  const { selected, open: openSamples } = useSampleList();

  function closeLanguage() {
    if (language.current) language.current.open = false;
  }

  function closePanels() {
    setPanel(null);
    closeLanguage();
  }

  function togglePanel(next: "navigation" | "search") {
    closeLanguage();
    setPanel(current => current === next ? null : next);
  }

  return (
    <header className={`d-header ${s.header}`} onKeyDown={event => {
      if (event.key !== "Escape") return;
      if (language.current?.open) {
        closeLanguage();
        language.current.querySelector("summary")?.focus();
      } else if (panel) {
        setPanel(null);
        (panel === "search" ? searchButton : toggle).current?.focus();
      }
    }}>
      <a href="#main-content" className="d-skip">{t("Skip to content", "Saltar al contenido", "Перейти к содержанию")}</a>
      <div className={s.masthead}>
        <button ref={toggle} className={s.menuToggle} type="button" aria-expanded={panel === "navigation"}
          aria-controls="d-main-nav" aria-label={panel === "navigation" ? t("Close navigation", "Cerrar navegación", "Закрыть меню") : t("Open navigation", "Abrir navegación", "Открыть меню")}
          onClick={() => togglePanel("navigation")}>
          <Icon type={panel === "navigation" ? "close" : "menu"} />
        </button>
        <Link className={s.logo} href={languagePrefix ? `/${languagePrefix}` : "/"} aria-label={`DIYASI, ${t("Home", "Inicio", "Главная")}`} onClick={closePanels}>
          DIYASI<span>INTIMATES, THOUGHTFULLY MADE</span>
        </Link>
        <nav className={s.primary} id="d-main-nav" data-open={panel === "navigation"} aria-label={t("Main navigation", "Navegación principal", "Основная навигация")}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={closePanels} aria-current={pathname === href ? "page" : undefined}
              className={href === customization ? s.customization : undefined}>{label}</Link>
          ))}
        </nav>
        <div className={s.actions}>
          <details ref={language} className={s.languageMenu} onToggle={event => {
            if (event.currentTarget.open) setPanel(null);
          }}>
            <summary aria-label={`${t("Language", "Idioma", "Язык")}: ${languageNames[currentLanguage]}`}>{currentLanguage.toUpperCase()}</summary>
            <div>
              {Object.entries(languages).filter(([lang]) => lang !== "x-default").map(([lang, href]) => (
                <a key={lang} href={href} hrefLang={lang} lang={lang}>{languageNames[lang]}</a>
              ))}
              {Object.keys(languages).length < 2 && Object.entries(languageNames).filter(([lang]) => lang !== currentLanguage).map(([lang, name]) =>
                <a key={lang} href={lang === "en" ? "/" : `/${lang}`} lang={lang}>{name} · {t("Home", "Inicio", "Главная")}</a>
              )}
            </div>
          </details>
          <button ref={searchButton} type="button" aria-label={t("Search styles", "Buscar modelos", "Поиск моделей")}
            aria-expanded={panel === "search"} aria-controls="d-style-search" onClick={() => togglePanel("search")}>
            <Icon type="search" />
          </button>
          <button type="button" aria-label={`${t("Sample list", "Lista de muestras", "Список образцов")}, ${selected.length}`} onClick={() => {
            closePanels();
            openSamples();
          }}>
            <Icon type="bag" /><span className={s.count}>{selected.length}</span>
          </button>
        </div>
      </div>
      <form className={s.search} id="d-style-search" action="/products" hidden={panel !== "search"}>
        <label htmlFor="d-search">{t("Search styles", "Buscar en el catálogo (EN)", "Поиск по каталогу (EN)")}</label>
        {panel === "search" && <input id="d-search" name="q" placeholder="LS006, DYS201…" autoFocus required />}
        <button type="submit">{t("Search", "Buscar", "Найти")}</button>
      </form>
    </header>
  );
}
