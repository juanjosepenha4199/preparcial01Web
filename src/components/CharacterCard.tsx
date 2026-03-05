import Link from "next/link";
import Image from "next/image";
import type { HPCharacter } from "@/lib/hp-api";
import { getHouseBgClass } from "@/lib/hp-api";

export default function CharacterCard({
  character,
  lang,
}: {
  character: HPCharacter;
  lang: string;
}) {
  const bgClass = getHouseBgClass(character.house);
  const href = `/${lang}/character/${character.id}`;
  const isLightBg = character.house === "Hufflepuff";
  const nameClass = isLightBg
    ? "p-3 text-gray-900 text-center font-medium"
    : "p-3 text-white text-center font-medium";

  return (
    <Link href={href} className="block">
      <article
        className={`${bgClass} rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow min-h-[200px] flex flex-col`}
      >
        <div className="relative w-full aspect-[3/4] bg-black/20">
          {character.image ? (
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div
              className={`w-full h-full flex items-center justify-center text-sm ${
                isLightBg ? "text-gray-800" : "text-white/80"
              }`}
            >
              {character.name}
            </div>
          )}
        </div>
        <div className={nameClass}>{character.name}</div>
      </article>
    </Link>
  );
}
