import ConsultForm from "./ConsultForm";
import Reveal from "./Reveal";

export default function ConsultSection({ id }) {
  return (
    <section id={id} className="scroll-mt-24 bg-paper py-12 md:py-16 lg:py-20">
      <div className="container-x">
        <Reveal className="consult-panel relative isolate mx-auto max-w-6xl overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#a66bf2] via-[#823bd7] to-[#4e12a0] px-3 py-5 shadow-xl sm:px-6 sm:py-7 md:rounded-[1.5rem] md:px-10 md:py-8 lg:px-12">
          <div className="relative z-10 mx-auto max-w-[840px]">
            <h2 className="text-center text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold text-white">
              READY TO GROW YOUR BUSINESS?
            </h2>
            <p className="mt-1 text-center text-sm font-bold text-[#4d2785] sm:text-base md:text-lg">
              Book Marketing Consultations
            </p>
            <div className="mt-5 md:mt-7">
              <ConsultForm id="consult-form" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
