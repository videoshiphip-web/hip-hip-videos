import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("apps-saas");

export default function Page() {
  return <ServicePage slug="apps-saas" />;
}
