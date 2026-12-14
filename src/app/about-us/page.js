import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ConsultSection from "@/components/ConsultSection";
import { Workflow, Users, Headset, Target, Eye, ArrowRight } from "lucide-react";
import { SEO } from "@/data/site";
import { meta } from "@/lib";

export const metadata = meta({
  title: SEO.about.title,
  description: SEO.about.description,
  path: "/about-us/",
  image: "/wp-content/uploads/2023/09/digital-marketing-agency.png",
  type: "article",
});

const WHY = [
  [Workflow, "First Working Process", "Revolutionizing Success: Pioneering Excellence in Every Step, Our First Working Process Unleashes Profitable Brands."],
  [Users, "Dedicated Team", "Dedicated Team, Dedicated Success: Your Vision, Our Commitment, Together Achieving Excellence in Every Endeavor"],
  [Headset, "24/7 Hours Support", "Supporting Your Success Around the Clock: 24/7 Assistance for Your Brand's Growth and Profitability."],
];

const MV = [
  [Target, "MISSION", "Empowering brands to achieve sustained growth and profitability through strategic brilliance and innovative marketing solutions, while delivering exceptional value and support to our clients."],
  [Eye, "VISION", "EnyoWebServices envisions a digital landscape where businesses, empowered by innovative strategies, flourish sustainably, setting new standards for brand excellence and profitability."],
];

export default function About() {
  return (
    <>
      <PageHero title="About Us" sub="EnyoWebServices -India’s Best Business Growth Company" />

      {/* 1. INTRO */}
      <section className="relative isolate overflow-hidden bg-paper py-16 md:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(rgba(83,17,170,.10)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]" />
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal className="min-w-0">
            <h1 className="mt-7 text-[clamp(2.5rem,4.3vw,3.75rem)] font-extrabold leading-[1.18] tracking-tight max-md:text-[clamp(1.75rem,8vw,2.5rem)]">
              <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">
                EnyoWebServices - India’s Best Business Growth Company
              </span>
            </h1>
            <Link href="/contact-us/#contactus" className="btn mt-10 gap-2">
              let&apos;s grow my business <ArrowRight size={18} aria-hidden />
            </Link>
          </Reveal>

          <Reveal delay={150} className="min-w-0">
            <h2 className="text-3xl font-semibold text-slate-700 md:text-4xl">Enyo Web Services</h2>
            <div className="mt-5 h-px w-16 bg-brand-purple/10" />
            <p className="mt-5 text-lg leading-8 text-slate-700 md:text-xl md:leading-9">
              <strong className="text-ink">EnyoWebServices</strong> is India’s Best Performance Marketing Agency. We’re known for scaling businesses aggressively at record time which no one can ever match.
            </p>
            <p className="mt-7 border-t border-brand-purple/10 pt-5 text-lg leading-8 text-slate-700 md:text-xl md:leading-9">
              <strong className="text-ink">EnyoWebServices</strong> is a group of people with creative minds where our top priority is client satisfaction. We started with a vision to help businesses to grow exponentially in a record period of time with our strategic marketing services.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. WHY CHOOSE US + MISSION/VISION */}
      <section className="bg-paper py-16 md:py-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Why Choose Us</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-brand-purple md:text-4xl">
                Specialist In Avoiding Clients On Financial Challenges
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">
                We’re focused on growing brand &amp; building a loyal relationship between the Brand &amp; its Customers
              </p>
            </Reveal>

            <div className="mt-9 grid gap-7">
              {WHY.map(([I, t, d], i) => (
                <Reveal key={t} delay={i * 120}>
                  <div className="flex items-center gap-5">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-purple to-brand-violet text-white shadow-[0_12px_30px_rgba(83,17,170,.28)] md:h-20 md:w-20">
                      <I size={30} aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink md:text-xl">{t}</h3>
                      <p className="mt-2 leading-7 text-slate-600">{d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid min-w-0 gap-7">
            {MV.map(([, t, d], i) => (
              <Reveal key={t} delay={i * 150} className="border-t border-brand-purple/10 pt-5">
                <h3 className="text-lg font-semibold uppercase text-slate-700">{t}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600 md:text-lg">{d}</p>
              </Reveal>
            ))}

            <Reveal delay={200}>
              <div className="overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(18,8,43,.2)]">
                <Image
                  src="/enyoweb/enyowebservices-cube-company.webp"
                  alt="EnyoWebServices logo on a white company box"
                  width={1600}
                  height={1067}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="block aspect-[3/2] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CTA band */}
      <section className="grad-anim relative overflow-hidden bg-gradient-to-r from-brand-purple via-brand-violet to-brand-purple py-16 text-center text-white md:py-20">
        <div aria-hidden className="float pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="float pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-cyan/25 blur-3xl" style={{ "--d": "2s" }} />
        <Reveal className="container-x relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl">We will help you to achieve your goals and to grow your business</h2>
          <p className="mt-3 text-lg text-white/85">EnyoWebServices -Complete Business solutions</p>
          <Link href="/contact-us/#contactus" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-bold text-brand-purple shadow-xl transition hover:-translate-y-0.5">
            CONTACT US <ArrowRight size={18} aria-hidden />
          </Link>
        </Reveal>
      </section>

      <ConsultSection />
    </>
  );
}