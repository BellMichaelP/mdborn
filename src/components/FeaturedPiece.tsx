import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/PieceCard";

export type FeaturedPieceData = {
  title: string;
  image: string;
  alt: string;
  paragraphs: string[];
  link?: { href: string; label: string };
};

// Fixed Gallery entries for presented or memorial pieces. They live in code
// (not the admin `pieces` table) because they are never offered as a donation
// thank-you, so they always show as display pieces with no donate flow.
export const featuredPieces: FeaturedPieceData[] = [
  {
    title: "The 3D SOCOM Flag",
    image: "/gallery/socom-flag-gala.jpg",
    alt: "Michael Bell beside the 3D SOCOM shotgun shell flag at the Wounded Warriors Abilities Ranch Annual Gala",
    paragraphs: [
      "Built in April 2024 from 1,092 shotgun shells set on a wavy galvanized sheet over an aluminum frame, so the flag ripples like it is moving. The seal of U.S. Special Operations Command sits in the blue field.",
      "It was shown at the Wounded Warriors Abilities Ranch Annual Gala in June 2024, then presented to General Bryan Fenton, Commander of USSOCOM. It now hangs at the entrance of SOCOM headquarters at MacDill Air Force Base in Tampa.",
    ],
    link: { href: "/making-of/socom-flag", label: "See how it was made" },
  },
  {
    title: "Purple Heart Memorial Flag",
    image: "/gallery/vfw-9272-memorial-flag.jpg",
    alt: "A wavy shotgun shell flag in a backlit white frame with a memorial plaque, hanging at VFW Post 9272",
    paragraphs: [
      "A wavy shotgun shell flag made as a memorial to a Purple Heart recipient. It hangs in a backlit frame at VFW Post 9272 in Seminole, Florida, above a memorial plaque.",
    ],
  },
];

export default function FeaturedPiece({ piece, priority = false }: { piece: FeaturedPieceData; priority?: boolean }) {
  return (
    <article className="mt-10 grid overflow-hidden rounded bg-white shadow-sm ring-1 ring-black/5 md:grid-cols-2">
      <div className="relative aspect-square bg-cream">
        <Image
          src={piece.image}
          alt={piece.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status="display" />
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 md:p-10">
        <p className="eyebrow">Featured · Shotgun Shell Flags</p>
        <h2 className="mt-2 text-3xl text-navy">{piece.title}</h2>
        {piece.paragraphs.map((text, i) => (
          <p key={i} className={`${i === 0 ? "mt-4" : "mt-3"} text-ink/80`}>
            {text}
          </p>
        ))}
        {piece.link && (
          <div className="mt-6">
            <Link href={piece.link.href} className="btn btn-red">
              {piece.link.label}
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
