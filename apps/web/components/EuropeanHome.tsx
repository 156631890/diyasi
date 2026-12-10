import LocalizedSampleReview from "@/components/LocalizedSampleReview";
import Link from "next/link";
import { sourcingLocales } from "@/lib/sourcing-translations";
import { buildMetadata } from "@/lib/seo";

const copy = {
  "fr": [
    "Fabricant de sous-vêtements en Chine, à Yiwu",
    "DIYASI est un fabricant de sous-vêtements en Chine. Comparez les culottes en coton, les modèles sans coutures et les sous-vêtements pour hommes. Choisissez un modèle du catalogue ou préparez un cahier des charges pour votre marque.",
    "Préparer une commande",
    "Les articles disponibles en stock se commandent à partir de 100 à 120 pièces. Vous pouvez combiner les tailles et les coloris disponibles. Pour une fabrication avec des matières en stock, comptez 100 à 120 pièces par modèle, dans une seule taille et un seul coloris.",
    "Consulter le catalogue (anglais)",
    "Demander un devis (anglais)",
    "Services de fabrication"
  ],
  "de": [
    "Unterwäschehersteller in China, Standort Yiwu",
    "DIYASI fertigt Unterwäsche in China. Als Hersteller in Yiwu bieten wir Baumwollslips, nahtlose Modelle und Herrenunterwäsche an. Wählen Sie ein Katalogmodell oder beschreiben Sie Schnitt, Stoff und Ausstattung für Ihre Eigenmarke.",
    "Eine Bestellung vorbereiten",
    "Bei fertiger Lagerware liegt die Mindestmenge bei 100 bis 120 Stück. Verfügbare Größen und Farben lassen sich kombinieren. Bei Fertigung aus vorhandenen Materialien gelten 100 bis 120 Stück je Modell in einer Farbe und einer Größe.",
    "Zum Produktkatalog (Englisch)",
    "Angebot anfragen (Englisch)",
    "Fertigungsangebote"
  ],
  "it": [
    "Produttore di intimo in Cina, a Yiwu",
    "DIYASI è un produttore di intimo in Cina. Confronta slip in cotone, intimo senza cuciture e modelli da uomo. Scegli un modello a catalogo oppure prepara le specifiche per la tua linea a marchio privato.",
    "Preparare un ordine",
    "Per i capi pronti a magazzino il minimo è di 100–120 pezzi, con possibilità di abbinare taglie e colori disponibili. Per produrre con tessuti e accessori a magazzino servono 100–120 pezzi per modello, in una sola taglia e un solo colore.",
    "Consulta il catalogo (inglese)",
    "Richiedi un preventivo (inglese)",
    "Servizi di produzione"
  ]
} as const;

export function homeMetadata(locale: keyof typeof copy) {
  const [title, description] = copy[locale];
  return buildMetadata({ title, description, path: "/" + locale });
}
export default function EuropeanHome({ locale }: { locale: keyof typeof copy }) {
  const [title, intro, order, minimum, catalog, quote, services] = copy[locale];
  return <main id="main-content" lang={locale}>
    <header className="d-article-head"><p className="d-eyebrow">DIYASI · Yiwu</p><h1>{title}</h1><p>{intro}</p></header>
    <section className="d-section d-article-body"><h2>{order}</h2><p>{minimum}</p><p><Link href="/products">{catalog}</Link> · <Link href="/contact#quote-form">{quote}</Link></p>
      <LocalizedSampleReview locale={locale} models={["DYS201", "DYS323"]} />
      <h2>{services}</h2>{Object.entries(sourcingLocales[locale].pages).map(([slug, [name, description]]) =>
        <section key={slug}><h3><Link href={`/${locale}/manufacturers/${slug}`}>{name}</Link></h3><p>{description}</p></section>
      )}
    </section>
  </main>;
}
