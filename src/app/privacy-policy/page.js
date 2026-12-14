import LegalPage from "@/components/LegalPage";
import { PRIVACY } from "@/data/privacy";
import { SEO } from "@/data/site";
import { meta } from "@/lib";

export const metadata = meta({ title: SEO.privacy.title, description: SEO.privacy.description, path: "/privacy-policy/", type: "article" });

export default function Page() {
  return <LegalPage title="Privacy Policy" data={PRIVACY} />;
}