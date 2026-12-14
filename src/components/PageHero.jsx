// Andar ke pages ka light header + curved kinaara
export default function PageHero({ title, sub, children }) {
  return (
    <section className="relative overflow-hidden bg-paper pb-16 pt-28 md:pb-20 md:pt-36">
      <div aria-hidden className="float pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl" />
      <div aria-hidden className="float pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand-magenta/15 blur-3xl" style={{ "--d": "2s" }} />
      <div className="container-x relative">
        <h1 className="fade-up max-w-3xl text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">{title}</span>
        </h1>
        {sub && <p className="fade-up mt-4 max-w-2xl text-lg text-slate-600 md:text-xl" style={{ "--d": ".15s" }}>{sub}</p>}
        {children && <div className="fade-up mt-8" style={{ "--d": ".3s" }}>{children}</div>}
      </div>
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full text-paper">
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 30s480 40 720 0v50z" />
      </svg>
    </section>
  );
}