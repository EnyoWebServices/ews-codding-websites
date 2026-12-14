import LegalPage from "@/components/LegalPage";
import { REFUND } from "@/data/refund";
import { SEO } from "@/data/site";
import { meta } from "@/lib";

export const metadata = meta({ title: SEO.refund.title, description: SEO.refund.description, path: "/return-refund-policy/", type: "article" });

export default function Page() {
  return <LegalPage title="Return and Refund Policy" data={REFUND} />;
}