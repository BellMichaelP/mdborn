import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/PieceCard";

// A fixed Gallery entry for the 3D SOCOM flag. It lives in code (not the admin
// `pieces` table) because it is a presented piece with its own making-of page,
// and it is never offered as a donation thank-you.
export default function FeaturedSocomFlag() {
  return (
    <article className="mt-10 grid overflow-hidden rounded bg-white shadow-sm ring-1 ring-black/5 md:grid-cols-2">
      <div className="relative aspect-square bg-cream">
        <Image
          src="/gallery/socom-flag-gala.jpg"
          alt="Michael Bell beside the 3D SOCOM shotgun shell flag at the Wounded Warriors Abilities Ranch Annual Gala"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status="display" />
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 md:p-10">
        <p className="eyebrow">Featured · Shotgun Shell Flags</p>
        <h2 className="mt-2 text-3xl text-navy">The 3D SOCOM Flag</h2>
        <p className="mt-4 text-ink/80">
          Built in April 2024 from 1,092 shotgun shells set on a wavy galvanized sheet over an aluminum frame, so the
          flag ripples like it is moving. The seal of U.S. Special Operations Command sits in the blue field.
        </p>
        <p className="mt-3 text-ink/80">
          It was shown at the Wounded Warriors Abilities Ranch Annual Gala in June 2024, then presented to General
          Bryan Fenton, Commander of USSOCOM. It now hangs at the entrance of SOCOM headquarters at MacDill Air Force
          Base in Tampa.
        </p>
        <div className="mt-6">
          <Link href="/making-of/socom-flag" className="btn btn-red">
            See how it was made
          </Link>
        </div>
      </div>
    </article>
  );
}
