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
  const borde = getHouseBorderClass(character.house);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-center text-gray-900 mb-6">
        {character.name}
      </h1>
      <article
        className={`flex flex-col md:flex-row rounded-lg overflow-hidden border-2 ${borde} bg-white shadow-lg`}
      >
        <div className="md:w-1/2 p-6 flex flex-col justify-center">
          <p>
            <strong>{t.house}:</strong> {character.house || "—"}
          </p>
          <p>
            <strong>{t.gender}:</strong> {character.gender || "—"}
          </p>
          <p>
            <strong>{t.wandInfo}:</strong> {character.wand?.core || "—"}
          </p>
          <p>
            <strong>{t.wandWood}:</strong> {character.wand?.wood || "—"}
          </p>
          <p>
            <strong>{t.wandLength}:</strong>{" "}
            {character.wand?.length != null
              ? String(character.wand.length)
              : "—"}
          </p>
        </div>
        <div className="md:w-1/2 relative w-full aspect-[3/4] md:min-h-[320px] bg-gray-100">
          {character.image ? (
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              {character.name}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
