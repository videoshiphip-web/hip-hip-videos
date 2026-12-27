import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("fashion");

export default function Page() {
  return <IndustryPage slug="fashion" />;
}
