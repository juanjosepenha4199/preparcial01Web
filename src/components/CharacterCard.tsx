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
  const bg = getHouseBgClass(character.house);
  const isClaro = character.house === "Hufflepuff";

  return (
    <Link href={`/${lang}/character/${character.id}`} className="block">
      <article
        className={`${bg} rounded-md overflow-hidden shadow hover:shadow-md min-h-[180px] flex flex-col`}
      >
        <div className="relative w-full aspect-[3/4] bg-black/10">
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
                isClaro ? "text-gray-800" : "text-white/90"
              }`}
            >
              {character.name}
            </div>
          )}
        </div>
        <div
          className={`py-2 px-2 text-center text-sm font-medium ${
            isClaro ? "text-gray-900" : "text-white"
          }`}
        >
          {character.name}
        </div>
      </article>
    </Link>
  );
}
