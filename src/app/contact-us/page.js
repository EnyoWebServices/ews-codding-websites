import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ConsultSection from "@/components/ConsultSection";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import { SITE, SEO } from "@/data/site";
import { meta } from "@/lib";

export const metadata = meta({
  title: SEO.contact.title,
  description: SEO.contact.description,
  path: "/contact-us/",
  image: "/wp-content/uploads/2023/09/EWSLOGOjpg.jpg",
  type: "article",
});

const SOCIAL = [
  ["Facebook", SITE.contactFacebookUrl],
  ["Twitter", SITE.social.Twitter],
  ["Linkedin", SITE.social.Linkedin],
  ["Instagram", SITE.social.Instagram],
];

export default function Contact() {
  const info = [
    [MapPin, "ADDRESS", <p key="a">{SITE.address}</p>],
    [
      Phone,
      "PHONE",
      SITE.phones.map(([t, h]) => (
        <a key={h} href={h} className="block hover:text-brand-purple">
          {t}
        </a>
      )),
    ],
    [Clock, "WORKING", SITE.hoursLines.map((l) => <p key={l}>{l}</p>)],
    [
      Mail,
      "EMAIL ADDRESS",
      SITE.contactEmails.map((e) => (
        <a
          key={e}
          href={`mailto:${e}`}
          className="block break-all hover:text-brand-purple"
        >
          {e}
        </a>
      )),
    ],
  ];

  return (
    <>
      <PageHero title="Contact Us" />

      {/* 1. ADDRESS / PHONE / WORKING / EMAIL */}
      <section className="py-10 md:py-12">
        <div className="container-x grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {info.map(([I, label, body], i) => (
            <Reveal
              key={label}
              delay={i * 100}
              className="group rounded-3xl p-5 ring-1 ring-brand-purple/10 transition hover:-translate-y-1 hover:shadow-glow md:p-6"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-purple to-brand-violet text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                <I size={22} aria-hidden />
              </span>
              <h2 className="mt-4 text-sm font-bold tracking-wide text-slate-500">
                {label}
              </h2>
              <div className="mt-2 space-y-1 font-semibold leading-relaxed">
                {body}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2. Text + social + map */}
      <section className="pb-14 md:pb-20">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <h2 className="text-[clamp(1.875rem,4vw,3rem)] font-extrabold text-brand-purple">
              Contact Us
            </h2>
            <h3 className="mt-3 text-lg font-bold capitalize md:text-xl">
              if you are interested in talking to us about a project, please
              send us a message
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg md:leading-8">
              Our response team is available to answer all your digital
              marketing and related queries. Get in touch with us, we would be
              more than happy to help you.
            </p>
            <ul className="mt-5 flex gap-3 md:mt-6">
              {SOCIAL.map(([name, href]) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="grid h-11 w-11 place-items-center rounded-full bg-paper text-brand-purple transition hover:-translate-y-1 hover:bg-brand-violet hover:text-white"
                  >
                    <SocialIcon name={name} size={19} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] shadow-lg md:aspect-[16/10] md:rounded-[2rem]">
              <iframe
                title="EnyoWebServices location"
                loading="lazy"
                className="absolute inset-0 block h-full w-full border-0"
                src={SITE.mapsEmbedUrl}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. READY TO GROW YOUR BUSINESS? + form */}
      <ConsultSection id="contactus" />
    </>
  );
}
