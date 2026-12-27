import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("product-ads");

export default function Page() {
  return <ServicePage slug="product-ads" />;
}
