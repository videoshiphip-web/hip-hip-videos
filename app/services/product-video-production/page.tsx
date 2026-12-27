import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("product-demos");

export default function Page() {
  return <ServicePage slug="product-demos" />;
}
