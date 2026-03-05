import Link from "next/link";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { fetchCharacterById } from "@/lib/hp-api";
import CharacterDetail from "@/src/components/CharacterDetail";
import { notFound } from "next/navigation";

const detailDesc =
  "Detalle del personaje: casa, actor, varita, especie, ascendencia y más.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { id } = await params;
  const character = await fetchCharacterById(id);
  if (!character) return { title: "HarryPotterApp" };
  return {
    title: `Detalle de ${character.name} * - HarryPotterApp`,
    description: detailDesc,
  };
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();

  const [t, character] = await Promise.all([
    getDictionary(lang as Locale),
    fetchCharacterById(id),
  ]);

  if (!character) notFound();

  return (
    <div className="px-4 py-5">
      <p className="mb-6">
        <Link
          href={`/${lang}`}
          className="text-blue-700 hover:underline text-sm"
        >
          ← {t.backToHome}
        </Link>
      </p>
      <CharacterDetail character={character} t={t} />
    </div>
  );
}
