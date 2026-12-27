import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("explainers");

export default function Page() {
  return <ServicePage slug="explainers" />;
}
