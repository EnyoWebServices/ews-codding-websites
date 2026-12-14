import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import ConsultSection from "@/components/ConsultSection";
import { SERVICES, SEO } from "@/data/site";
import { meta } from "@/lib";

export const metadata = meta({ title: SEO.services.title, description: SEO.services.description, path: "/services/", type: "article" });

export default function Services() {
  return (
    <>
      <PageHero title="Our Services" sub="Grow Your Business with Our Marketing Company" />

      <section className="bg-paper py-12 md:py-16">
        <div className="container-x grid gap-4 md:grid-cols-2 md:gap-6">
          {SERVICES.map(([t, d, ic], i) => (
            <Reveal key={t} delay={(i % 2) * 120} className="group flex gap-4 rounded-3xl p-4 ring-1 ring-brand-purple/10 transition hover:-translate-y-1 hover:shadow-glow sm:gap-5 sm:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-violet text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110 sm:h-14 sm:w-14"><Icon name={ic} size={24} /></span>
              <div>
                <h2 className="text-lg font-bold sm:text-xl">{t}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-14 md:py-20">
        <div className="container-x grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <h3 className="font-semibold text-slate-500">Our Approach</h3>
            <h2 className="mt-2 text-[clamp(1.875rem,4vw,3rem)] font-extrabold capitalize text-brand-purple">our company is here to help you</h2>
            <p className="mt-4 text-base leading-7 text-slate-700 md:mt-5 md:text-lg md:leading-8">EnyoWebServices, a dynamic agency, specializes in transformative brand strategies and innovative marketing solutions. With our expert team, we empower brands for sustained growth and profitability.</p>
          </Reveal>
          <Reveal delay={150}>
            <Image
              src="/enyoweb/enyowebservices-inner-company-768x599.webp"
              alt="EnyoWebServices office reception"
              width={768}
              height={599}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full rounded-3xl object-cover shadow-[0_24px_60px_rgba(18,8,43,.18)]"
            />
          </Reveal>
        </div>
      </section>

      <ConsultSection />
    </>
  );
}