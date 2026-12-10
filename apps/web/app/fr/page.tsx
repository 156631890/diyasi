import EuropeanHome, { homeMetadata } from "@/components/EuropeanHome";

export const metadata = homeMetadata("fr");
export default function Page() { return <EuropeanHome locale="fr" />; }
