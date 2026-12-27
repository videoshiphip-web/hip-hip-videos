import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("beauty-cosmetics");

export default function Page() {
  return <IndustryPage slug="beauty-cosmetics" />;
}
