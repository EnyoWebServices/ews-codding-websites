import Reveal from "./Reveal";
import { AdsVisual, DesignVisual, SocialVisual } from "./ServiceVisualsA";
import { AutomationVisual, WebVisual, SeoVisual } from "./ServiceVisualsB";
import ServiceRibbon from "./ServiceRibbon";

const ITEMS = [
  {
    title: "Meta & Google Ads", Visual: AdsVisual,
    text: "We run your ads on Facebook, Instagram, Google and YouTube. We set up the campaign, check it every day and move your budget to what brings real enquiries.",
    chips: ["Facebook & Instagram Ads", "Google Ads", "YouTube Ads"],
  },
  {
    title: "Creative Designing", Visual: DesignVisual,
    text: "Posts, banners, logos and ad creatives that look like your brand and make people stop scrolling. We also edit your videos.",
    chips: ["Social media posts", "Ad creatives", "Logos", "Video editing"],
  },
  {
    title: "Social Media Management", Visual: SocialVisual,
    text: "We plan your content, post on time and reply to comments, so your page stays active and your brand stays on people's minds.",
    chips: ["Content plan", "Daily posting", "Community replies"],
  },
  {
    title: "AI Automation", Visual: AutomationVisual,
    text: "Leads from your ads and website go straight into a Google Sheet and your team gets an alert. Less typing and fewer missed enquiries.",
    chips: ["Lead capture", "Google Sheets", "Instant alerts"],
  },
  {
    title: "Website Development", Visual: WebVisual,
    text: "Fast, mobile-friendly websites and landing pages that are built to turn visitors into enquiries. We also build apps and online stores.",
    chips: ["Business websites", "Landing pages", "E-commerce", "Apps"],
  },
  {
    title: "SEO", Visual: SeoVisual,
    text: "We help your website show up when people search Google for what you sell, with fixes on your site and steady content that builds trust.",
    chips: ["Local SEO", "Content"],
  },
];

export default function ServiceShowcase() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#f2eeff] to-[#eef1fe] pb-16 md:pb-24">
      <div aria-hidden className="float pointer-events-none absolute -left-32 top-40 -z-10 h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl" />
      <div aria-hidden className="float pointer-events-none absolute -right-32 bottom-20 -z-10 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl" style={{ "--d": "2s" }} />

      <div className="mb-5 md:mb-6">
        <ServiceRibbon />
      </div>

      <div className="container-x">
        <Reveal className="mb-8 text-left md:mb-12">
          <h2 className="max-w-3xl text-[clamp(1.75rem,5vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
            Our{" "}
            <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">
              Digital Marketing
            </span>{" "}
            Services
          </h2>
        </Reveal>

        <div className="space-y-8 md:space-y-10">
          {ITEMS.map(({ title, text, chips, Visual }, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={title}>
                <article className="grid items-center gap-6 rounded-[1.5rem] bg-white p-4 shadow-[0_20px_60px_rgba(83,17,170,.10)] ring-1 ring-brand-purple/10 sm:gap-8 sm:rounded-[2.5rem] sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10">
                  <div className={`order-1 ${flip ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="rounded-[1.35rem] bg-gradient-to-br from-brand-violet/25 via-brand-cyan/20 to-brand-magenta/25 p-2.5 sm:rounded-[2rem] sm:p-7">
                      <div className="relative h-[17.5rem] overflow-hidden rounded-[1.15rem] bg-white shadow-[0_18px_50px_rgba(83,17,170,.18)] sm:h-[24rem] sm:rounded-[1.75rem]">
                        <Visual />
                      </div>
                    </div>
                  </div>

                  <div className={`order-2 min-w-0 ${flip ? "lg:order-1" : "lg:order-2"}`}>
                    <h3 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl">
                      <span className="bg-gradient-to-r from-brand-purple to-brand-violet bg-clip-text text-transparent">{title}</span>
                    </h3>
                    <p className="mt-3 max-w-md text-base leading-7 text-slate-600 sm:mt-4 sm:text-lg sm:leading-8">{text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
                      {chips.map((c) => (
                        <li key={c} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-ink sm:px-4 sm:py-2 sm:text-sm">{c}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}