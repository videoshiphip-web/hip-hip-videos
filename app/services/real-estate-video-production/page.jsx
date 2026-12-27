import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("real-estate");

export default function Page() {
  return <ServicePage slug="real-estate" />;
}
