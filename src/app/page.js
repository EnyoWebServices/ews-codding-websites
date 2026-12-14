import Link from "next/link";
import Reveal from "@/components/Reveal";
import PointerFollowImage from "@/components/PointerFollowImage";
import { Palette, Gem, TrendingUp } from "lucide-react";
import HeroDashboard from "@/components/HeroDashboard";
import HeroFlowBackground from "@/components/HeroFlowBackground";
import GlowText from "@/components/GlowText";
import ReviewBadges from "@/components/ReviewBadges";
import GrowthCta from "@/components/GrowthCta";
import ClientsMarquee from "@/components/ClientsMarquee";
import { SEO } from "@/data/site";
import { asset, meta } from "@/lib";
import ConsultSection from "@/components/ConsultSection";
import Testimonials from "@/components/Testimonials";
import HowItStarts from "@/components/HowItStarts";
import WhyUs from "@/components/WhyUs";
import ServiceShowcase from "@/components/ServiceShowcase";
import ServiceRibbon from "@/components/ServiceRibbon";
import SectionDots from "@/components/SectionDots";
import ABOUT_IMAGE from "../../public/enyoweb/enyowebservices-office-door3.webp";



export const metadata = meta({ title: SEO.home.title, description: SEO.home.description, path: "/" });

const HEADLINE = "Websites & Ads That Multiply Your Profits.";
// const ABOUT_IMAGE = asset("../../public/enyoweb/enyowebservices-office-door3.webp");

const PILLARS = [
  [Palette, "We Build Brands", "Turning Ideas into Reality with Our Exceptional Branding Strategies."],
  [Gem, "Empowering Profitable Brands", "We help drive brand profitability with our strategic brilliance."],
  [TrendingUp, "Business Growth Consultation", "Expert insights and skill empowerment for your business growth."],
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section id="home" className="relative min-h-[100svh] overflow-hidden bg-paper pb-6 pt-28 max-md:flex max-md:min-h-[100svh] max-md:flex-col max-md:pb-8 max-md:pt-24 md:pb-10 md:pt-28 lg:pb-0 lg:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(83,17,170,.10)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <HeroFlowBackground />
        <div aria-hidden className="float pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl" />
        <div aria-hidden className="float pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-brand-cyan/15 blur-3xl" style={{ "--d": "2s" }} />

        <div className="container-x relative z-10 pb-0 max-md:flex max-md:flex-1 max-md:flex-col">
          <Reveal className="mx-auto w-full max-w-[68rem] text-center max-md:flex max-md:flex-1 max-md:flex-col max-md:justify-evenly max-md:gap-4">
            <h1 aria-label={HEADLINE} className="hero-mobile-heading mx-auto max-w-5xl font-display text-[clamp(2rem,6vw,5rem)] font-extrabold leading-[1.15] tracking-[0.01em] text-ink max-md:!text-[clamp(2rem,10vw,3rem)]">
              <span className="block whitespace-normal md:whitespace-nowrap">
                <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent max-md:!text-[150%]" style={{ fontSize: "110%", animation: "gradient 15s ease infinite" }}>Websites</span>
              </span>
              <span className="block whitespace-normal md:whitespace-nowrap">
                <GlowText text="&" />{" "}
                <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent max-md:!text-[150%]" style={{ fontSize: "110%", animation: "gradient 15s ease infinite" }}>Ads</span>{" "}
                <GlowText text="That Multiply" />
              </span>
              <span className="block whitespace-normal md:whitespace-nowrap">
                <GlowText text="Your" />{" "}
                <span className="profit-highlight relative inline-block">
                  <GlowText text="Profits." />
                  <svg aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none" className="profit-underline text-brand-violet">
                    <path className="profit-underline-path" pathLength="1" d="M 2 14 C 80 20, 205 7, 298 13" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="7" />
                  </svg>
                  <svg aria-hidden="true" viewBox="0 0 51 51" className="profit-pencil">
                    <path d="M36.204 1.044C32.02 2.814 5.66 31.155 4.514 35.116c-.632 2.182-1.75 5.516-2.483 7.409-3.024 7.805-1.54 9.29 6.265 6.265 1.893-.733 5.227-1.848 7.41-2.477 3.834-1.105 4.473-1.647 19.175-16.27 0 0 10.63-10.546 15.21-15.125C53 8.997 42.021-1.418 36.203 1.044Zm7.263 5.369c3.56 3.28 4.114 4.749 2.643 6.995l-1.115 1.7-4.586-4.543-4.585-4.544 1.42-1.157C39.311 3.18 40.2 3.4 43.467 6.413ZM37.863 13.3l4.266 4.304-11.547 11.561-11.547 11.561-4.48-4.446-4.481-4.447 11.404-11.418c6.273-6.28 11.566-11.42 11.762-11.42.197 0 2.277 1.938 4.623 4.305ZM12.016 39.03l3.54 3.584-3.562 1.098-5.316 1.641c-1.665.516-1.727.455-1.211-1.21l1.614-5.226c1.289-4.177.685-4.191 4.935.113Z" fill="currentColor" />
                  </svg>
                </span>
              </span>
            </h1>

            <div className="mx-auto mt-8 w-full max-w-[46rem] text-center sm:mt-9 max-md:mt-0">
              <p className="text-[clamp(0.8rem,4.1vw,1rem)] font-bold leading-relaxed tracking-[-0.02em] text-slate-700 sm:text-lg md:inline-flex md:items-center md:text-xl md:text-brand-purple">
                <span>4+ Years</span>
                <span aria-hidden="true" className="mx-3 text-brand-purple/60">|</span>
                <span>350+ Brands</span>
                <span aria-hidden="true" className="mx-3 text-brand-purple/60">|</span>
                <span>5+ Crore Ad spent</span>
              </p>
              <p className="mx-auto mt-2 max-w-[23rem] text-base font-medium leading-snug text-ink max-md:text-[clamp(1.05rem,4.8vw,1.4rem)] sm:text-lg md:max-w-[38rem] md:text-xl">
                <span className="font-semibold text-ink [-webkit-text-stroke:0.25px_rgba(83,17,170,0.35)]">
                  A dedicated team of specialists,<br className="md:hidden" />
                  {" "}delivering remarkable work to our clients worldwide!
                </span>
              </p>
            </div>

            <div className="mt-6 flex justify-center max-md:mt-0">
              <GrowthCta />
            </div>

            <div id="hero-review-badges" className="mt-8 md:mt-10 max-md:mt-0">
              <ReviewBadges />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dashboard-stage relative z-10 bg-paper pb-4 pt-10 md:py-12">
        <Reveal delay={150} threshold={0.3} className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
          <HeroDashboard />
        </Reveal>
      </section>

      {/* PILLARS */}
      <section className="relative overflow-hidden bg-paper pb-12 pt-16 sm:pb-14 sm:pt-20 md:pb-16 md:pt-24">
        {/* Depth: dot grid, glow orbs, floating glass shapes */}
        <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(83,17,170,.14)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div aria-hidden className="float pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-brand-violet/20 blur-3xl" />
        <div aria-hidden className="float pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl" style={{ "--d": "2s" }} />
        <div aria-hidden className="float pointer-events-none absolute right-[8%] top-24 hidden h-24 w-24 rotate-12 rounded-3xl border border-brand-purple/10 bg-gradient-to-br from-white/70 to-brand-violet/10 backdrop-blur-sm md:block" style={{ "--d": "1s" }} />
        <div aria-hidden className="float pointer-events-none absolute bottom-40 left-[6%] hidden h-16 w-16 rounded-full border border-brand-purple/10 bg-gradient-to-br from-white/70 to-brand-cyan/20 backdrop-blur-sm md:block" style={{ "--d": "3s" }} />

        <div className="container-x relative">
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-purple/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-purple">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" /> What we do
              </span>
              <h2 className="mt-4 text-[clamp(1.875rem,5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-ink">
                We&apos;re Here To Make Your{" "}
                <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">Online Brand.</span>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-lg leading-8 text-slate-600">
                Meta ads, Google ads, SEO and websites. We look after the whole online side of your business, so you deal with one team instead of five.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
            {PILLARS.map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className="group relative h-full transition-transform duration-500 hover:-translate-y-2">
                  <div className="pointer-events-none absolute -inset-px rounded-[1.8rem] bg-gradient-to-br from-brand-purple/35 via-brand-violet/25 to-brand-purple/35 opacity-50 transition duration-500 group-hover:opacity-100" />
                  <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-white p-5 shadow-[0_18px_50px_rgba(83,17,170,.10)] transition-shadow duration-500 group-hover:shadow-[0_28px_70px_rgba(83,17,170,.22)] md:p-7">
                    <span aria-hidden className="absolute -right-3 -top-6 select-none text-[7rem] font-extrabold leading-none text-brand-purple/[0.06]">0{i + 1}</span>
                    <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-violet text-white shadow-glow transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <I size={26} aria-hidden />
                    </span>
                    <h3 className="relative mt-6 text-xl font-bold">{t}</h3>
                    <p className="relative mt-2 leading-7 text-slate-600">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative overflow-hidden bg-paper py-3">
        <ServiceRibbon />
      </section>
      <div id="services">
        <ServiceShowcase />
      </div>

      {/* ABOUT */}
      <section id="about" className="relative isolate overflow-hidden bg-paper py-14 md:py-24">
        <div aria-hidden className="about-section-backdrop pointer-events-none absolute inset-0 z-0 opacity-[0.055]" style={{ backgroundImage: `url("${ABOUT_IMAGE}")` }} />

        <div className="container-x relative z-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal repeat className="min-w-0">
            <div className="rounded-[1.5rem] shadow-[0_28px_70px_rgba(18,8,43,.22)]">
              <div className="overflow-hidden rounded-[1.5rem] [clip-path:inset(0_round_1.5rem)] [transform:translateZ(0)]">
                <PointerFollowImage src={ABOUT_IMAGE} alt="EnyoWebServices office entrance" />
              </div>
            </div>
          </Reveal>
          <div className="min-w-0">
            <Reveal direction="left" repeat>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-purple/10 bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-purple shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_10px_rgba(27,176,206,.65)]" />
                About us
              </p>
              <h2 className="mt-5 max-w-xl text-[clamp(1.875rem,4vw,3rem)] font-extrabold leading-[1.08]">
                <span className="text-brand-purple">Our Company Is Here To Help You</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:mt-6 md:text-lg md:leading-8">
                EnyoWebServices is your dynamic partner, specializing in transformative brand strategies and innovative marketing solutions. Our dedicated team empowers brands, turning ideas into reality and shaping a brighter future in the digital age.
              </p>
            </Reveal>
            <Reveal direction="right" delay={100} repeat className="mt-8">
              <Link href="/about-us/" className="btn">Read More</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <div id="reviews">
        <Testimonials />
      </div>

      <div id="process">
        <HowItStarts />
      </div>

      <div id="why-us">
        <WhyUs />
      </div>

      {/* CLIENTS (centered + sliding) */}
      <section id="clients" className="relative isolate overflow-hidden bg-paper py-14 md:py-20 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(83,17,170,.10)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]" />
        <div aria-hidden className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-brand-violet/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-brand-cyan/15 blur-3xl" />
        <div className="container-x relative z-10 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-purple/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-purple">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" /> Trusted by brands
            </span>
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,3rem)] font-extrabold text-ink">
              Our Awesome{" "}
              <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">Clients</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">Brands we have worked with.</p>
          </Reveal>
        </div>
        <ClientsMarquee />
      </section>

      <ConsultSection id="contact" />

      <SectionDots />
    </>
  );
}