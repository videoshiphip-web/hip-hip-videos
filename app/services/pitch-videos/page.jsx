import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("pitch");

export default function Page() {
  return <ServicePage slug="pitch" />;
}
