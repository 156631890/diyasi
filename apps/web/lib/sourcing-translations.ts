import { russianManufacturerSlugs } from "./sourcing-locale-routes";
import dictionaries from "@/data/sourcing-locales.json";
import spanishGuides from "@/data/spanish-guides.json";
export type SourcingLocale="es"|"fr"|"de"|"it";
export type SourcingDictionary={home:string;hub:string;guides:string;specs:string;questions:string;related:string;contact:string;evidence:string;assessment:string;rows:string[][];sections:string[][];faq:string[][];pages:Record<string,string[]>};
export const sourcingLocales = Object.fromEntries(Object.entries(dictionaries).map(([lang, dictionary]) => [
  lang, { ...dictionary, pages: Object.fromEntries(Object.entries(dictionary.pages).filter(([slug]) => slug !== "bra-manufacturer")) },
])) as Record<SourcingLocale, SourcingDictionary>;
export const translatedGuides=spanishGuides;
export const translatedPaths = [
  "/fr", "/de", "/it",
  ...russianManufacturerSlugs.map(slug => "/ru/manufacturers/" + slug),
  ...Object.entries(sourcingLocales).flatMap(([locale, dictionary]) =>
    Object.keys(dictionary.pages).map(slug => `/${locale}/manufacturers/${slug}`)),
  ...spanishGuides.map(guide => "/es/guides/" + guide.slug),
];
