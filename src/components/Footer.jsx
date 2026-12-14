import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import SocialIcon from "./SocialIcon";
import NavLogo from "./NavLogo";
import { SITE } from "@/data/site";

const LINKS = [
  ["Terms and Conditions", "/term-conditions/"],
  ["Privacy Policy", "/privacy-policy/"],
  ["Return and Refund Policy", "/return-refund-policy/"],
  ["Contact Us", "/contact-us/"],
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-paper text-slate-600">
      <div aria-hidden className="pointer-events-none absolute -left-20 top-8 h-64 w-64 rounded-full bg-brand-violet/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />
      <div className="container-x relative z-10 grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-12 md:py-16">
        <div className="md:pr-6">
          <NavLogo staticLogo />
          <p className="mt-5 max-w-sm leading-7 text-slate-600">
            EnyoWebServices: Your partner for brand excellence. We specialize in strategic brilliance and innovative marketing, shaping brighter futures for businesses.
          </p>
          <div className="mt-6 flex gap-3">
            {Object.entries(SITE.social).map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="rounded-full border border-brand-purple/10 bg-white/75 p-2.5 text-brand-purple shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-brand-violet hover:text-white hover:shadow-[0_10px_24px_rgba(83,17,170,.2)]">
                <SocialIcon name={name} size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="md:border-l md:border-brand-purple/10 md:pl-8">
          <h2 className="font-display text-xl font-bold tracking-tight text-ink">Important Links.</h2>
          <span aria-hidden className="mt-3 block h-0.5 w-10 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan" />
          <ul className="mt-5 space-y-3">
            {LINKS.map(([l, h]) => (
              <li key={h}><Link href={h} className="inline-flex transition-all hover:translate-x-1 hover:text-brand-purple">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:border-l md:border-brand-purple/10 md:pl-8">
          <h2 className="font-display text-xl font-bold tracking-tight text-ink">Contact &amp; reach us!</h2>
          <span aria-hidden className="mt-3 block h-0.5 w-10 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan" />
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 text-brand-purple ring-1 ring-brand-purple/10"><Phone size={17} /></span>
              <a href={SITE.phoneHref} className="mt-1.5 transition-colors hover:text-brand-purple">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 text-brand-purple ring-1 ring-brand-purple/10"><Mail size={17} /></span>
              <a href={`mailto:${SITE.emails[0]}`} className="mt-1.5 transition-colors hover:text-brand-purple">{SITE.emails[0]}</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 text-brand-purple ring-1 ring-brand-purple/10"><MapPin size={17} /></span>
              <span className="mt-1.5 leading-6">{SITE.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative z-10 py-5 text-center text-xs tracking-wide text-slate-500">© 2027 EnyoWebServices. All rights reserved.</div>
    </footer>
  );
}