import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("electronics-gadgets");

export default function Page() {
  return <IndustryPage slug="electronics-gadgets" />;
}
