import Image from "next/image";
import { CLIENTS, CLIENTS_SECONDARY } from "@/data/site";
import { asset } from "@/lib";

function Group({ hidden, clients = CLIENTS, reversed = false, localImages = false }) {
  const items = reversed ? [...clients].reverse() : clients;

  return (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {items.map(([src, name]) => (
        <li key={name} className="flex h-36 w-36 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl bg-white px-4 py-5 shadow-[0_8px_32px_rgba(83,17,170,.06)] ring-1 ring-white/80 sm:h-40 sm:w-40 md:h-48 md:w-48 md:gap-4 md:rounded-3xl md:px-6 md:py-7">
          <Image src={localImages ? src : asset(src)} alt={hidden ? "" : name} width={144} height={112} sizes="(max-width:639px) 112px, (max-width:767px) 120px, 144px" className="h-20 w-28 object-contain sm:h-22 sm:w-30 md:h-24 md:w-32" />
          <span className="text-center text-sm font-bold text-ink">{name}</span>
        </li>
      ))}
    </ul>
  );
}

// Client cards move continuously in two directions.
export default function ClientsMarquee() {
  return (
    <div className="container-x">
      <div className="client-slider mt-8 space-y-4 overflow-hidden py-4 sm:mt-10 sm:space-y-6 sm:py-8 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className="overflow-hidden">
          <div className="client-track client-track-left">
            <Group localImages />
            <Group hidden localImages />
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="client-track client-track-right">
            <Group clients={CLIENTS_SECONDARY} reversed localImages />
            <Group clients={CLIENTS_SECONDARY} hidden reversed localImages />
          </div>
        </div>
      </div>
    </div>
  );
}