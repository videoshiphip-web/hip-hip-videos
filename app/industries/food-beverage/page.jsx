import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("food-beverage");

export default function Page() {
  return <IndustryPage slug="food-beverage" />;
}
