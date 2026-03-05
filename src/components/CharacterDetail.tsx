import Image from "next/image";
import type { HPCharacter } from "@/lib/hp-api";
import { getHouseBorderClass } from "@/lib/hp-api";

export default function CharacterDetail({
  character,
  t,
}: {
  character: HPCharacter;
  t: Record<string, string>;
}) {
  const borderClass = getHouseBorderClass(character.house);
  const { wand } = character;

  return (
    <article
      className={`max-w-2xl mx-auto rounded-xl overflow-hidden border-4 ${borderClass} bg-white shadow-lg`}
    >
      <div className="relative w-full aspect-[3/4] bg-gray-200">
        {character.image ? (
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            {character.name}
          </div>
        )}
      </div>
      <div className="p-6 space-y-3">
        <h1 className="text-2xl font-bold text-gray-900">{character.name}</h1>
        <p>
          <strong>{t.gender}:</strong> {character.gender || "—"}
        </p>
        <p>
          <strong>{t.house}:</strong> {character.house || "—"}
        </p>
        <p>
          <strong>{t.actor}:</strong> {character.actor || "—"}
        </p>
        <p>
          <strong>{t.species}:</strong> {character.species || "—"}
        </p>
        <p>
          <strong>{t.ancestry}:</strong> {character.ancestry || "—"}
        </p>

        <section className="mt-4 pt-4 border-t border-gray-200">
          <h2 className="text-lg font-semibold mb-2">{t.wandInfo}</h2>
          <ul className="space-y-1">
            <li>
              <strong>{t.wandWood}:</strong> {wand?.wood || "—"}
            </li>
            <li>
              <strong>{t.wandCore}:</strong> {wand?.core || "—"}
            </li>
            <li>
              <strong>{t.wandLength}:</strong>{" "}
              {wand?.length != null ? `${wand.length} cm` : "—"}
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
