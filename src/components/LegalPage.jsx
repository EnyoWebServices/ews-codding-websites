import PageHero from "./PageHero";
import Rich from "./Rich";

export default function LegalPage({ title, data }) {
  return (
    <>
      <PageHero title={title} sub={data.updated} />
      <article className="container-x max-w-3xl pb-14 pt-4 md:pb-24 md:pt-6">
        <Rich lines={data.body} />
      </article>
    </>
  );
}