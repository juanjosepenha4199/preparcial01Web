import Link from "next/link";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { fetchFirst12Characters } from "@/lib/hp-api";
import CharacterList from "@/src/components/CharacterList";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const desc =
    lang === "en"
      ? "Harry Potter characters list with house and species."
      : "Listado de personajes de Harry Potter con casa y especie.";
  return { title: "Listado de personajes - HarryPotterApp", description: desc };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [t, characters] = await Promise.all([
    getDictionary(lang as Locale),
    fetchFirst12Characters(),
  ]);

  return (
    <div className="px-4 py-5 max-w-5xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <h1 className="text-xl font-semibold text-gray-800">
          {t.characterListTitle}
        </h1>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500">{t.currentLanguage}</span>
          <span>{lang}</span>
          <Link
            href={lang === "es" ? "/en" : "/es"}
            className="text-blue-700 hover:underline"
          >
            {t.changeLanguage}
          </Link>
        </div>
      </div>
      {characters.length === 0 ? (
        <p className="text-gray-500">{t.error}</p>
      ) : (
        <CharacterList characters={characters} lang={lang} />
      )}
    </div>
  );
}
