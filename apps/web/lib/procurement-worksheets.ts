import type { Worksheet } from "@/components/ProcurementWorksheet";
const base={columns:["Field","What to record","Your entry"] as [string,string,string],download:"Download completed worksheet (CSV)",privacy:"Entries stay in this page until you leave or reload. Download a copy to keep them; this worksheet does not submit an enquiry.",placeholder:"Enter your requirement"};
export const newsWorksheets: Record<string, Worksheet> = {
  "womens-boyshorts-vs-long-leg-underwear": {
    ...base,
    id: "boyshort-fit-record",
    title: "Record your boyshort fit comparison",
    intro: "Label each observation A or B. Use the same wearer, load, hold time, rest interval and wash state for both samples. Download the readings with your wear notes.",
    placeholder: "Enter your observation",
    fields: [
      ["Sample", "Model, marked size, revision and wash state for A and B"],
      ["Size selection", "Waist and hip in cm, chart used and selected size"],
      ["Relaxed leg opening", "Flat width in cm and the measuring points"],
      ["Extended leg opening", "Width in cm at the same points, applied load and hold time"],
      ["After release", "Rest interval and remeasured flat width in cm"],
      ["During wear", "Hem position before and after walking and sitting, pressure at the opening and seat coverage"],
      ["Sampling decision", "Keep the size, try an adjacent size or request a specific pattern change"],
    ],
  },
  "us-underwear-label-evidence": {
    ...base,
    id: "us-underwear-label-approval",
    title: "Underwear label evidence record",
    intro: "Use one record per model and sample revision. Mark a field as open if the responsible business has yet to confirm it.",
    fields: [
      ["Model and revision", "Brand SKU, factory model, colorway and physical sample version"],
      ["Body and components", "Fabric references, component locations, generic fiber names and supporting percentages"],
      ["Origin evidence", "Manufacturing stages, source documents and shipment-specific decision"],
      ["Business identification", "Name or valid RN confirmed by the responsible party"],
      ["Care evidence", "Method, sample reference, observations and approved instructions"],
      ["Claim and surface", "Exact text, component scope, packaging or product page location"],
      ["Artwork proof", "Version, wording, print position and assembled sample reference"],
      ["Decision and owner", "Approver, open points, release date and substitution procedure"],
    ],
  },
  "textile-materials-outlook-2026-underwear-sourcing": {
    ...base, id: "material-evidence-brief", title: "Your material evidence brief",
    intro: "Complete one record per proposed model and revision. Record missing evidence as an open item; this worksheet does not certify a material or confirm a quotation.",
    fields: [
      ["Model and revision", "Catalogue model, brand SKU and sample version"],
      ["Component breakdown", "Body, gusset, lace, elastic and other components separately"],
      ["Requested claim", "Exact proposed packaging or listing wording and component scope"],
      ["Feedstock and percentage", "Claimed origin, recycled content and which material it covers"],
      ["Supporting evidence", "Document reference, issuer, scope, validity and link to the order"],
      ["Sample decision", "Reference, comparison method, observations and unresolved changes"],
      ["Commercial conditions", "Garment/component quantities, exclusions, validity and surplus terms"],
      ["Open items and owner", "Missing evidence, required answer and person closing each item"]
    ]
  },
  "apparel-returns-data-underwear-fit-approval": {
    ...base, id: "fit-returns-review", title: "Your fit and returns review record",
    intro: "Use one record per model, size and batch. Enter real cohort counts from your own records; this worksheet neither supplies a benchmark nor calculates or predicts a return rate.",
    fields: [
      ["Model, size and batch", "Brand SKU, factory model, sample revision and production reference"],
      ["Fit promise and approval", "Rise, coverage, measurement method and approved specification"],
      ["Cohort and observation window", "Sales period, return cutoff and exchange treatment"],
      ["Garments sold and shipped", "Fulfilled units in this cohort; keep packs/orders separate"],
      ["Garments returned", "Returned units belonging to the same cohort and window"],
      ["Primary reason counts", "Fit, coverage expectation, dispatch, construction or other; reconcile total"],
      ["Condition and evidence", "Inspection, photographs, care information and underlying record reference"],
      ["Corrective action and owner", "Listing, sample or process revision; responsible person and review date"]
    ]
  },
  "eu-textile-rules-2026-underwear-buyers": {
    ...base, id: "eu-textile-data-checklist", title: "Your EU textile data preparation checklist",
    intro: "Organise the evidence for a market-specific review with your responsible EU business. These suggested fields are not a statutory form, compliance approval or digital product passport.",
    fields: [
      ["Product and revision", "Brand SKU, factory model, variants and specification version"],
      ["Component materials", "Body, gusset, trim, elastic and supporting document references"],
      ["Measured weight", "Result, unit, measurement method and treatment of packaging"],
      ["Destination and operator", "Market, importer and business responsible under the applicable rule"],
      ["Rule-specific review", "EPR scheme, unsold-goods rule or adopted product measure; scope and date"],
      ["Order and batch", "Order, shipment, quantities and the specification actually supplied"],
      ["Inventory status", "Unsold/returned units, condition, decision and evidence references"],
      ["Open questions and owner", "Missing evidence, adviser confirmation and person responsible"]
    ]
  }
};
export const resourceWorksheets:Record<string,Worksheet>={
 "private-label-underwear-moq-guide":{...base,id:"moq-allocation",title:"Your model allocation and component worksheet",intro:"Use one copy per model. Enter the size × colour quantities as separate lines in the downloaded file, reconcile the total, then ask the supplier to accept or revise the allocation. Blank fields are not confirmed terms.",fields:[
 ["Model / revision","Source model and sample version"],["Size × colour quantities","List each combination and units; reconcile the sum"],["Total garments","Whole units for this model only"],["Proposed fabric / colours","Available reference or custom development"],["Garment minimum accepted","Supplier response; do not infer acceptance from the catalogue"],["Component purchased / used","Separate label, elastic and packaging quantities"],["Unused component balance","Quantity, charge, owner and storage arrangement"],["Reorder decision","Availability and terms that must be reconfirmed"]
 ]},
 "waistband-customization-mens-boxer-briefs-private-label":{...base,id:"waistband-approval",title:"Waistband sample approval record",intro:"Complete one record for each elastic and garment combination. Keep the swatch approval separate from the assembled garment decision. This blank record is a buyer tool, not a completed factory test.",fields:[
 ["Model and sample version","Identify the garment and elastic reference"],["Artwork revision","Vector file, colours, logo height and repeat spacing"],["Dimensions and method","Width, relaxed length and agreed extension method"],["Join and placement","Seam position and repeat alignment"],["Swatch observation","Appearance and feel before attachment"],["Garment observation","Fit, rolling and logo distortion on the assembled sample"],["Care check","Procedure, date, changes and agreed acceptance criteria"],["Decision and open changes","Approve, revise or reject; record who makes the decision"],["Component quotation","Minimum, purchased/used quantity and surplus arrangement"]
 ]},
 "underwear-manufacturer-for-startup-brands":{...base,id:"first-order-rfq",title:"First-order RFQ handoff",intro:"Use this to send a defined first order for quotation after choosing the product direction. It records what the supplier needs to answer; it is separate from planning the brand, positioning and launch budget.",fields:[
 ["Selected model","Source reference and intended brand SKU"],["Destination and channel","Country and proposed sales use"],["Quantity by size / colour","One grid per model"],["Changes from catalogue","Separate fixed requirements from optional alternatives"],["Sample requirement","Size, material, branding and question the sample should resolve"],["Quotation exclusions","Development, packing, freight and import assumptions"],["Unresolved items","Questions needing a written answer"],["Approval owner and date","Who releases the sample and final specification"]
 ]},
 "traceless-vs-seamless-underwear-yoga-brands":{...base,id:"join-inspection",title:"Bonded and stitched join comparison record",intro:"Compare the same area on identified samples before and after the agreed care procedure. Record observations, not an assumed pass. No durability or laboratory result is supplied by this worksheet.",fields:[
 ["Samples A / B","Model, size, colour and revision"],["Area examined","Gusset, side join or leg edge"],["Attachment","Bonded, stitched or other confirmed construction"],["Before care","Flatness, edge condition and photograph reference"],["Care / extension procedure","Agreed method and conditions"],["After care","Opening, delamination, thread change or curling observed"],["Decision","Agreed criteria, result and next revision"]
 ]}
};
export const localizedWorksheets:Record<string,Worksheet>={
 "/es/empaque-personalizado":{
 id:"es-especificacion-empaque",title:"Ficha de empaque para completar",intro:"Prepare una ficha por formato. Complete las especificaciones y descargue el archivo para solicitar una cotización. Las dimensiones y cantidades deben acordarse; esta ficha no es una oferta.",
 columns:["Campo","Qué indicar","Su requisito"],download:"Descargar ficha completada (CSV)",privacy:"Los datos permanecen en esta página hasta cerrarla o recargarla. Descargue una copia para conservarlos; la ficha no envía una consulta.",placeholder:"Escriba su requisito",
 fields:[["Modelo y contenido","Prenda, talla y unidades por paquete"],["Formato y medidas","Bolsa, caja o etiqueta; ancho, alto y fondo si corresponde"],["Material y acabado","Referencia solicitada, espesor o gramaje por confirmar"],["Arte de impresión","Versión, colores, caras y posición"],["Texto y código","Idioma, SKU, talla, código de barras y datos aprobados"],["Cantidades","Componentes comprados, usados y sobrantes"],["Prueba física","Muestra empaquetada, cierre, legibilidad y escaneo"],["Aprobación","Versión final, responsable y cambios pendientes"]]
 },
 "/ru/packaging":{
 id:"ru-upakovka",title:"Заполняемая спецификация упаковки",intro:"Подготовьте отдельную запись для каждого формата и скачайте её для запроса расчёта. Размеры и количества требуют согласования; это рабочий бланк покупателя, а не предложение фабрики.",
 columns:["Поле","Что указать","Ваше требование"],download:"Скачать заполненный бланк (CSV)",privacy:"Данные остаются на странице до её закрытия или обновления. Скачайте файл, чтобы сохранить их; бланк не отправляет запрос.",placeholder:"Введите требование",
 fields:[["Модель и комплект","Изделие, размер и штук в упаковке"],["Формат и габариты","Пакет, коробка или бирка; ширина, высота и глубина"],["Материал и отделка","Запрошенный материал; толщину или плотность согласовать"],["Макет","Версия, цвета, стороны и положение печати"],["Текст и код","Язык, SKU, размер, штрихкод и утверждённые данные"],["Количество","Закуплено, использовано и остаток компонентов"],["Физический образец","Закрытие, читаемость и сканирование кода"],["Утверждение","Версия, ответственный и открытые изменения"]]
 },
 "/es/fabricante-ropa-interior-china":{
 id:"es-desarrollo-oem",title:"Ficha de desarrollo y aprobación OEM",intro:"Separe los datos del modelo existente de los cambios solicitados. Complete los campos para que la revisión de viabilidad responda a una versión concreta.",columns:["Campo","Qué indicar","Su requisito"],download:"Descargar ficha OEM (CSV)",privacy:"Los datos permanecen en esta página hasta cerrarla o recargarla. Descargue una copia; la ficha no envía una consulta.",placeholder:"Escriba su requisito",
 fields:[["Ruta","Modelo de catálogo con marca o nuevo desarrollo"],["Referencia","Modelo, fotos marcadas y revisión de ficha"],["Medidas","Puntos, unidades, talla base y tallaje solicitado"],["Materiales","Cuerpo, refuerzo y adornos por separado"],["Cambios","Qué se conserva, qué cambia y qué sigue abierto"],["Muestra","Objetivo, talla y versión a revisar"],["Pedido","Cantidad por talla/color y destino"],["Aprobación final","Muestra, arte, empaque y cotización de la misma versión"]]
 },
 "/ru/private-label":{
 id:"ru-oem-brief",title:"Бланк разработки и утверждения OEM",intro:"Отделите данные исходной модели от запрошенных изменений. Заполните бланк, чтобы оценка осуществимости относилась к конкретной версии изделия.",columns:["Поле","Что указать","Ваше требование"],download:"Скачать бланк OEM (CSV)",privacy:"Данные остаются на странице до её закрытия или обновления. Скачайте копию; бланк не отправляет запрос.",placeholder:"Введите требование",
 fields:[["Вариант заказа","Каталожная модель с брендом или новая разработка"],["Исходная модель","Артикул, фотографии с отметками и версия спецификации"],["Мерки","Точки, единицы, базовый размер и размерный ряд"],["Материалы","Основная ткань, ластовица и отделка отдельно"],["Изменения","Что сохранить, что изменить и открытые вопросы"],["Образец","Задача проверки, размер и версия"],["Заказ","Количество по размерам/цветам и страна"],["Финальное утверждение","Образец, макеты, упаковка и расчёт одной версии"]]
 }
};
