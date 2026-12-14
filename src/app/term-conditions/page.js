import LegalPage from "@/components/LegalPage";
import { TERMS } from "@/data/terms";
import { SEO } from "@/data/site";
import { meta } from "@/lib";

export const metadata = meta({ title: SEO.terms.title, description: SEO.terms.description, path: "/term-conditions/", type: "article" });

export default function Page() {
  return <LegalPage title="Term & Conditions" data={TERMS} />;
}