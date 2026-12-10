import EuropeanHome, { homeMetadata } from "@/components/EuropeanHome";

export const metadata = homeMetadata("de");
export default function Page() { return <EuropeanHome locale="de" />; }
