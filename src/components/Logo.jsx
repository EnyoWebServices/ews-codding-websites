import Image from "next/image";
import { SITE } from "@/data/site";

// Safed badge ke andar logo. Logo ke chaaron taraf ka khali safed hissa scale se crop ho jata hai.
export default function Logo({ className = "h-12 w-[4.5rem]", animate = true }) {
  return (
    <span className={`relative block overflow-hidden rounded-2xl bg-white ${className} ${animate ? "logo-animate" : ""}`}>
      <Image src={SITE.logo} alt={SITE.name} width={514} height={578} sizes="72px" className="h-full w-full scale-[1.15] object-cover" />
    </span>
  );
}