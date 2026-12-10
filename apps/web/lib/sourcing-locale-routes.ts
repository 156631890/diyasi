// Availability is shared by the switcher, metadata and sitemap.
export const russianManufacturerSlugs = [
  "private-label-underwear-manufacturer",
  "low-moq-underwear-manufacturer",
  "custom-underwear-manufacturer",
  "seamless-underwear-manufacturer",
  "mens-underwear-manufacturer",
  "underwear-factory",
  "lingerie-manufacturer",
  "lingerie-supplier",
  "private-label-lingerie"
] as const;
const spanishManufacturers = new Set(["private-label-underwear-manufacturer", "low-moq-underwear-manufacturer", "custom-underwear-manufacturer", "seamless-underwear-manufacturer"]);
const europeanManufacturers = new Set([...spanishManufacturers, "mens-underwear-manufacturer", "lingerie-manufacturer", "underwear-factory"]);
const spanishGuides = new Set(["underwear-manufacturing-cost", "underwear-manufacturing-process", "underwear-moq-explained"]);
export const homeLanguages = { en: "/", es: "/es", ru: "/ru", fr: "/fr", de: "/de", it: "/it", "x-default": "/" };

export function sourcingAlternates(path: string): Record<string, string> | undefined {
  if (Object.values(homeLanguages).includes(path)) return homeLanguages;
  const match = path.match(/^\/(?:(es|ru|fr|de|it)\/)?(manufacturers|guides)\/([^/]+)$/);
  if (!match) return;
  const [, current, section, slug] = match;
  const english = `/${section}/${slug}`;
  const languages: Record<string, string> = { en: english };
  if (section === "guides" && spanishGuides.has(slug)) languages.es = "/es" + english;
  if (section === "manufacturers") {
    if (spanishManufacturers.has(slug)) languages.es = "/es" + english;
    if (europeanManufacturers.has(slug)) for (const lang of ["fr", "de", "it"]) languages[lang] = "/" + lang + english;
    if (russianManufacturerSlugs.some(item => item === slug)) languages.ru = "/ru" + english;
  }
  if (Object.keys(languages).length === 1 || (current && !(current in languages))) return;
  return { ...languages, "x-default": english };
}
