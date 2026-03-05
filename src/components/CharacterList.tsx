import CharacterCard from "./CharacterCard";
import type { HPCharacter } from "@/lib/hp-api";

export default function CharacterList({
  characters,
  lang,
}: {
  characters: HPCharacter[];
  lang: string;
}) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 list-none p-0 m-0">
      {characters.map((c) => (
        <li key={c.id}>
          <CharacterCard character={c} lang={lang} />
        </li>
      ))}
    </ul>
  );
}
