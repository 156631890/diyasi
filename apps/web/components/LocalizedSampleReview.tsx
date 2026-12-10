import Link from "next/link";
import { catalogProducts } from "@/lib/catalog-source";
import { finishedGarmentSpecs } from "@/lib/product-source-evidence";

const copy = {
  "de": [
    "Katalogmodelle für die Musterprüfung",
    "Öffnen Sie das Datenblatt des ausgewählten Modells. Vergleichen Sie zuerst die Größe auf dem Etikett mit dem Größenbereich im Katalog. Für die Anprobe brauchen Sie die Maße des fertigen Kleidungsstücks. Eine Körpermaßtabelle beschreibt dagegen die Person, die das Stück tragen soll. Schreiben Sie bei jedem Wert dazu, welche der beiden Angaben gemeint ist.",
    "Legen Sie das Muster entspannt auf eine ebene Fläche. Messen Sie die Bundweite von Kante zu Kante und notieren Sie die Einheit. Fotografieren Sie die Messpunkte zusammen mit einem Maßband. Vereinbaren Sie für jede wichtige Stelle eine zulässige Abweichung. Halten Sie im Freigabevermerk fest, ob die Korrektur nur das Muster oder auch weitere Größen betrifft.",
    "Modell und Datenblatt (Englisch)",
    "Kataloggrößen",
    "Größe",
    "Bundweite flach (cm)",
    "Hüftweite flach (cm)",
    "Seitenlänge (cm)",
    "Leibhöhe (cm)",
    "Maße des fertigen Musters",
    "Übertragen Sie die Modellnummer, Mustergröße und Farbe in die Anfrage. Fragen Sie getrennt nach dem Preis des Musters, der Fracht und den Kosten einer weiteren Musterrunde. Lassen Sie Verfügbarkeit, Liefertermin und die endgültige Mengenaufteilung schriftlich bestätigen."
  ],
  "it": [
    "Modelli di catalogo per la verifica del campione",
    "Apri la scheda del modello scelto e controlla le taglie riportate nel catalogo. Per valutare la vestibilità servono le misure del capo finito. Le misure del corpo descrivono invece la persona che lo indosserà. Indica nel foglio di prova a quale delle due categorie appartiene ogni misura e conserva l’unità accanto al valore originale.",
    "Appoggia il campione su un piano senza tendere il tessuto. Misura la vita da un bordo all’altro e fotografa il metro nella posizione usata. Concorda la tolleranza per ogni punto importante. Se richiedi una modifica, specifica se riguarda solo la taglia provata oppure la progressione di tutta la serie.",
    "Modello e scheda tecnica (inglese)",
    "Taglie di catalogo",
    "Taglia",
    "Vita in piano (cm)",
    "Fianchi in piano (cm)",
    "Lato (cm)",
    "Altezza (cm)",
    "Misure del capo finito",
    "Riporta nella richiesta il modello, la taglia del campione e il colore. Chiedi voci separate per il campione, il trasporto e un eventuale secondo prototipo. Prima di ordinare, fai confermare per iscritto la disponibilità, la data e la ripartizione finale per taglia."
  ],
  "fr": [
    "Modèles du catalogue à contrôler sur échantillon",
    "Ouvrez la fiche du modèle retenu et vérifiez les tailles indiquées dans le catalogue. Pour juger de la coupe, utilisez les mesures du vêtement fini. Un tableau de mensurations décrit le corps de la personne qui le porte. Précisez dans votre fiche de contrôle la nature de chaque valeur ainsi que son unité.",
    "Posez le vêtement à plat sans étirer le tissu. Mesurez la ceinture d’un bord à l’autre et photographiez la position du mètre. Convenez d’une tolérance pour chaque point important. Si une correction est nécessaire, indiquez si elle concerne la taille essayée ou la gradation de toute la série.",
    "Modèle et fiche technique (anglais)",
    "Tailles du catalogue",
    "Taille",
    "Ceinture à plat (cm)",
    "Hanches à plat (cm)",
    "Côté (cm)",
    "Hauteur (cm)",
    "Mesures du vêtement fini",
    "Indiquez la référence, la taille et le coloris de l’échantillon dans votre demande. Demandez des lignes distinctes pour le prototype, le transport et une seconde mise au point éventuelle. Faites confirmer par écrit la disponibilité, le calendrier et la répartition finale avant de commander."
  ],
  "es": [
    "Modelos de catálogo para revisar la muestra",
    "Abra la ficha del modelo elegido y compruebe las tallas que figuran en el catálogo. Para aprobar el ajuste necesita las medidas de la prenda terminada. Una tabla de medidas corporales describe a la persona que la lleva. Identifique el tipo de medida y la unidad junto a cada valor de su hoja de revisión.",
    "Extienda la muestra sin tensar el tejido. Mida la cintura de borde a borde y fotografíe la cinta en la posición utilizada. Acuerde una tolerancia para cada punto crítico. Si pide una revisión, indique si afecta a la talla de la prueba o al escalado de toda la serie.",
    "Modelo y ficha técnica (inglés)",
    "Tallas de catálogo",
    "Talla",
    "Cintura en plano (cm)",
    "Cadera en plano (cm)",
    "Lateral (cm)",
    "Tiro (cm)",
    "Medidas de la prenda terminada",
    "Incluya el modelo, la talla y el color en su consulta. Pida importes separados para la muestra, el transporte y una posible segunda revisión. Confirme por escrito la disponibilidad, los plazos y las cantidades por talla antes de realizar el pedido."
  ],
  "ru": [
    "Модели и размеры для проверки образца",
    "Откройте карточку выбранной модели и сверьте размер на ярлыке с диапазоном в каталоге. Для оценки посадки нужны мерки готового изделия. Таблица мерок тела относится к человеку, для которого подбирают размер. Рядом с каждым значением в листе проверки запишите тип измерения и единицу.",
    "Разложите образец на ровной поверхности без натяжения. Измерьте пояс от края до края и сфотографируйте положение сантиметровой ленты. Для каждой важной мерки согласуйте допустимое отклонение. Если нужна доработка, отметьте, относится ли она только к образцу или также к другим размерам.",
    "Артикул и техническая карточка (EN)",
    "Размеры по каталогу",
    "Размер",
    "Пояс в разложенном виде (см)",
    "Ширина по бёдрам (см)",
    "Боковой шов (см)",
    "Высота посадки (см)",
    "Мерки готового изделия",
    "В заявке укажите модель, размер и цвет образца. Запросите отдельные суммы за изготовление, доставку и повторную доработку. Перед заказом подтвердите в переписке наличие, срок и окончательную разбивку по размерам."
  ]
} as const;

type Props = { locale: keyof typeof copy; models: string[] };

export default function LocalizedSampleReview({ locale, models }: Props) {
  const selected = models.map(id => catalogProducts.find(item => item.model_number === id)).filter(item => item !== undefined);
  if (!selected.length) return null;
  const [heading, reading, method, document, sizes, size, waist, hip, side, rise, chart, quote] = copy[locale];
  return <section className="d-article-body">
    <h2>{heading}</h2><p>{reading}</p>
    {selected.map(model => {
      const measurements = finishedGarmentSpecs[model.model_number];
      return <div key={model.slug}>
        <h3><Link href={"/products/" + model.slug}>{model.model_number} · {document}</Link></h3>
        <p>{sizes}: {model.size.replace(/^Standard American \/ European [Ss]ize\s*-\s*/, "")}</p>
        {measurements && <div className="d-table-scroll"><table>
          <caption>{model.model_number} · {chart}</caption>
          <thead><tr>{[size, waist, hip, side, rise].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{measurements.rows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={index}>{value.toLocaleString(locale)}</td>)}</tr>)}</tbody>
        </table></div>}
      </div>;
    })}
    <p>{method}</p><p>{quote}</p>
  </section>;
}
