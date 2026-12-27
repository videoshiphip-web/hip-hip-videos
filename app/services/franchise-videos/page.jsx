import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("franchise");

export default function Page() {
  return <ServicePage slug="franchise" />;
}
