import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

/** The company emblem in its own colours, on white as in the brochure. */
export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name}, home`}>
      <span className="cut-sm grid size-11 place-items-center bg-white">
        <Image src="/emblem.png" alt="" width={36} height={36} priority />
      </span>
      <span className="text-[0.95rem] leading-[1.15] font-semibold" aria-hidden="true">
        Global Podium
        <span className="block font-normal text-accent">Technologies</span>
      </span>
    </Link>
  );
}
