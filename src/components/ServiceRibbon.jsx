const ITEMS = ["Meta Ads", "Google Ads", "SEO", "Website Design", "Social Media", "Branding", "Video Editing", "App Development"];

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap text-lg font-bold text-white/90">
          {t}
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
        </li>
      ))}
    </ul>
  );
}

// Thodi tirchi purple patti jisme services lagatar slide karti hain
export default function ServiceRibbon() {
  return (
    <div className="container-x">
      <div className="marquee flex h-16 w-full skew-y-[-0.5deg] items-center overflow-hidden bg-gradient-to-r from-brand-purple via-brand-violet to-brand-purple shadow-glow ring-1 ring-brand-purple/10">
        <div className="marquee-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  );
}