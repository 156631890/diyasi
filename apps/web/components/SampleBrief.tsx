"use client";

import {quotePieces} from "@/lib/sample-list";
import {useState} from "react";
import type {SampleProduct} from "./SampleList";
import {downloadCsv, makeCsv, validQuantity} from "@/lib/buyer-export";
import {SITE_ORIGIN} from "@/lib/site-config";
import s from "./SampleBrief.module.css";

type Plan = {quantity: string; sizes: string; colors: string};
export default function SampleBrief({products, spanish, ru = false, copyPieces}: {copyPieces: (pieces: Record<string, string>) => void; products: SampleProduct[]; spanish: boolean; ru?:boolean}) {
  const [plans, setPlans] = useState<Record<string, Plan>>({});
  const [notice, setNotice] = useState("");
  const plan = (slug: string): Plan => plans[slug] ?? {quantity: "", sizes: "", colors: ""};
  const valid = products.every(p => validQuantity(plan(p.slug).quantity));
  const total = products.reduce((n, p) => n + (validQuantity(plan(p.slug).quantity) ? Number(plan(p.slug).quantity) : 0), 0);
  function edit(slug: string, key: keyof Plan, value: string) {
    setPlans(current => ({...current, [slug]: {...(current[slug] ?? {quantity: "", sizes: "", colors: ""}), [key]: value}}));
    setNotice("");
  }
  const pieces = quotePieces(products.map(p => p.slug), Object.fromEntries(products.map(p => [p.slug, plan(p.slug).quantity])));
  function download() {
    if (!valid) return;
    downloadCsv(makeCsv([
      ru ? ["Модель", "Изделие (EN)", "Количество", "Размеры", "Цвета", "Карточка (EN)", "Статус"] : spanish ? ["Modelo", "Producto (EN)", "Unidades", "Tallas", "Colores", "Ficha (EN)", "Estado"] : ["Model", "Product", "Requested pieces", "Size allocation requested", "Color allocation requested", "Product URL", "Status"],
      ...products.map(p => [p.model_number, p.product_name, plan(p.slug).quantity || (ru ? "Уточнить" : spanish ? "Por confirmar" : "To confirm"), plan(p.slug).sizes || (ru ? "Уточнить" : spanish ? "Por confirmar" : "To confirm"), plan(p.slug).colors || (ru ? "Уточнить" : spanish ? "Por confirmar" : "To confirm"), `${SITE_ORIGIN}/products/${p.slug}`, (ru ? "Черновик; размеры, цвета, стоимость образцов и минимум требуют согласования; запрос не отправлен" : spanish ? "Borrador; confirmar tallas, colores, costes y mínimo por separado; consulta no enviada" : "Planning draft only; confirm size/color mix, sample costs and MOQ separately; no enquiry submitted")]),
    ]), "diyasi-sample-brief.csv");
    setNotice(ru ? "CSV подготовлен. Запрос не отправлен." : spanish ? "CSV preparado. No se ha enviado una consulta." : "CSV prepared. No enquiry has been sent.");
  }
  return <section className={s.brief} aria-labelledby="sample-brief-title">
    <h3 id="sample-brief-title">{ru ? "План размеров и цветов" : spanish ? "Plan de tallas y colores" : "Plan your size & color mix"}</h3>
    <p>{ru ? "Можно скопировать количество по моделям в запрос в этой вкладке. Размеры и цвета останутся в CSV." : spanish ? "Puedes copiar las cantidades por modelo a la consulta en esta pestaña. Las tallas y los colores solo se incluyen en el CSV." : "Copy quantities by style to the enquiry in this tab. Size and color allocations stay in the CSV."}</p>
    {products.map(p => <fieldset key={p.slug}><legend>{p.model_number}</legend><label>{ru ? "Плановое количество" : spanish ? "Piezas previstas" : "Planned pieces"}<input type="number" min="1" max="100000000" step="1" value={plan(p.slug).quantity} aria-invalid={!validQuantity(plan(p.slug).quantity)} onChange={e => edit(p.slug, "quantity", e.target.value)}/></label><label>{ru ? "Распределение по размерам" : spanish ? "Reparto por talla" : "Size allocation"}<input maxLength={200} placeholder="S: 20, M: 40, L: 40, XL: 20" value={plan(p.slug).sizes} onChange={e => edit(p.slug, "sizes", e.target.value)}/></label><label>{ru ? "Распределение по цветам" : spanish ? "Reparto por color" : "Color allocation"}<input maxLength={200} placeholder={ru ? "Укажите цвета и количество" : spanish ? "Indica colores y cantidades" : "List colors and quantities"} value={plan(p.slug).colors} onChange={e => edit(p.slug, "colors", e.target.value)}/></label></fieldset>)}
    <p>{ru ? "Плановый итог" : spanish ? "Total previsto" : "Planned total"}: <strong>{total.toLocaleString()}</strong> {ru ? "шт." : spanish ? "piezas" : "pieces"}. {ru ? "Пустые количества требуют уточнения. Это не подтверждение минимальной партии." : spanish ? "Las cantidades vacías quedan por confirmar. No confirma el MOQ." : "Blank quantities remain to confirm. This does not confirm MOQ eligibility."}</p>
    {!valid && <p role="alert">{ru ? "Укажите целое число от 1 до 100 000 000 или оставьте поле пустым." : spanish ? "Usa un número entero de 1 a 100.000.000 o deja la cantidad vacía." : "Use a whole number from 1 to 100,000,000, or leave the quantity blank."}</p>}
    <button type="button" className="d-button d-button-wide" disabled={!valid || !products.length} onClick={download}>{ru ? "Скачать план образцов (CSV)" : spanish ? "Descargar plan de muestras (CSV)" : "Download sample brief (CSV)"}</button>
    <p className={s.note}>{ru ? "Временный черновик на этой странице. Уточните мерки, распределение и минимумы компонентов у команды." : spanish ? "Borrador temporal en esta página. Comprueba medidas, reparto y mínimos de componentes con el equipo." : "A temporary draft on this page. Confirm garment measurements, size/color allocation and custom-component minimums with the team."}</p>
    {pieces === null && valid && <p role="alert">{ru ? "Для запроса укажите до 9 999 999 штук на модель." : spanish ? "La consulta admite hasta 9 999 999 unidades por modelo." : "Enquiries accept up to 9,999,999 pieces per style."}</p>}
    {pieces && Object.keys(pieces).length > 0 && <button type="button" className="d-button d-button-wide" onClick={() => {
      copyPieces(pieces);
      setNotice(ru ? "Количество скопировано. Проверьте запрос перед отправкой." : spanish ? "Cantidades copiadas. Revisa la consulta antes de enviarla." : "Quantities copied. Review your enquiry before sending.");
    }}>{ru ? "Скопировать количество в запрос" : spanish ? "Copiar cantidades a la consulta" : "Copy quantities to enquiry"}</button>}
    <p role="status">{notice}</p>
  </section>;
}
