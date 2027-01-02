"use client";

import { resolveBrief } from "@/lib/buyer-brief";
import { getPublicProduct } from "@/lib/public-routing";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  safeAnalyticsContext,
  trackAnalyticsEvent,
  startAnalytics,
  stopAnalytics,
} from "@/lib/analytics";

import { ADS_CHOICE, paidAllowed, setPaidChoice } from "@/lib/paid-measurement";

function subscribe(callback: () => void) {
  window.addEventListener("diyasi-consent-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("diyasi-consent-change", callback);
    window.removeEventListener("storage", callback);
  };
}
const serverConsent = () => null;

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(
    subscribe,
    getAnalyticsConsent,
    serverConsent,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [allowAds, setAllowAds] = useState(false);
  const lastPath = useRef("");
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === ADS_CHOICE && getAnalyticsConsent() === "granted") startAnalytics();
    }
    window.addEventListener("storage",sync);
    return () => window.removeEventListener("storage",sync);
  }, []);
  const ru = pathname === "/ru" || pathname.startsWith("/ru/");
  const spanish = pathname === "/es" || pathname.startsWith("/es/");
  useEffect(() => {
    if (consent !== "granted") {
      stopAnalytics();
      lastPath.current = "";
      return;
    }
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackAnalyticsEvent("page_view");
    const context = safeAnalyticsContext(pathname);
    if (context?.product_id) trackAnalyticsEvent("product_view");
    if (pathname === "/contact" && resolveBrief(new URLSearchParams(window.location.search))?.stock) {
      trackAnalyticsEvent("stock_plan_opened", "ready-stock");
    }
  }, [pathname, consent]);

  useEffect(() => {
    if (consent !== "granted") return;
    function trackChoice(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.protocol === "mailto:") { trackAnalyticsEvent("email_started"); return; }
      if (anchor.origin !== window.location.origin) return;

      const path = anchor.pathname;
      if (anchor.dataset.sizeChart) {
        const product = getPublicProduct(anchor.dataset.sizeChart);
        if (product) trackAnalyticsEvent("size_chart_clicked", undefined, product.id);
      } else if (path === "/downloads/diyasi-size-comparison.csv") {
        trackAnalyticsEvent("size_sheet_clicked");
      } else if (path === "/downloads/diyasi-printed-size-rows-20261230.csv") {
        trackAnalyticsEvent("printed_size_sheet_clicked");
      } else if (path.startsWith("/products/")) {
        const product = getPublicProduct(path.slice("/products/".length));
        if (product) trackAnalyticsEvent("model_link_clicked", undefined, product.id);
      }
    }
    function trackBrief(e: Event) {
      if (e.target instanceof HTMLFormElement && e.target.dataset.tradeRoute)
        trackAnalyticsEvent("brief_opened", e.target.dataset.tradeRoute);
    }
    document.addEventListener("click", trackChoice, true);
    document.addEventListener("submit", trackBrief, true);
    return () => {
      document.removeEventListener("click", trackChoice, true);
      document.removeEventListener("submit", trackBrief, true);
    };
  }, [consent]);

  if (!safeAnalyticsContext(pathname)) return null;
  function choose(value: "granted" | "denied") {
    setPaidChoice(value === "granted" && allowAds);
    setAnalyticsConsent(value);
    if (value === "granted") startAnalytics();
    setSettingsOpen(false);
  }
  return (
    <>
      <button
        className="d-cookie-settings"
        type="button"
        onClick={() => { setAllowAds(paidAllowed()); setSettingsOpen(true); }}
      >
        {ru ? "Настройки cookies" : spanish ? "Preferencias de cookies" : "Cookie preferences"}
      </button>
      {(consent === null || settingsOpen) && (
        <section
          className="d-cookie-banner"
          aria-label={
            ru ? "Настройки конфиденциальности" : spanish ? "Preferencias de privacidad" : "Privacy preferences"
          }
        >
          <div>
            <strong>
              {ru ? "Помогите улучшить сайт" : spanish ? "Ayúdanos a mejorar tu visita"
                : "Help us make your visit better"}
            </strong>
            <p>
              {ru ? "С вашего разрешения Google Analytics измеряет посещения и клики для улучшения каталога. Контактные данные и текст формы не передаются. Вы можете отказаться или изменить выбор." : spanish ? "Con tu permiso, Google Analytics mide visitas y clics para mejorar nuestro catálogo. No enviamos tus datos de contacto ni el texto del formulario. Puedes rechazarlo o cambiar tu elección."
                : "With your permission, Google Analytics measures visits and clicks to help us improve our catalogue. We do not send your contact details or form messages. You can decline or change your choice."}{" "}
              <a href="/privacy-policy">
                {ru ? "Политика конфиденциальности (EN)" : spanish ? "Privacidad" : "Privacy policy"}
              </a>
            </p>
            <label className="d-measure-choice">
              <input type="checkbox" checked={allowAds} onChange={e => setAllowAds(e.currentTarget.checked)} />
              <span>{ru ? "Также разрешить Google Ads измерять переходы по рекламе, клики и сохранённые запросы с помощью файлов cookie. Без персонализации." : spanish ? "Permitir también que Google Ads use cookies para medir clics y consultas guardadas. Sin personalización." : "Also allow Google Ads to use cookies and click IDs to measure contact clicks and saved quotes. No personalised ads."}</span>
            </label>
          </div>
          <div className="d-cookie-actions">
            <button
              type="button"
              className="d-button d-button-outline"
              onClick={() => choose("denied")}
            >
              {ru ? "Отклонить" : spanish ? "Rechazar" : "Decline"}
            </button>
            <button
              type="button"
              className="d-button"
              onClick={() => choose("granted")}
            >
              {allowAds ? (ru ? "Принять выбранное" : spanish ? "Permitir selección" : "Allow selected") : (ru ? "Разрешить аналитику" : spanish ? "Permitir estadísticas" : "Allow analytics")}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
