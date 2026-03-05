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
      ? "Explore the magical world of Harry Potter, from heroes to voldemort: character list with house, species and details."
      : "Explora el universo de Harry Potter, desde héroes hasta voldemort: listado de personajes con casa, especie y datos.";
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
    <div className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {t.characterListTitle}
        </h1>
        <nav className="flex items-center gap-4 text-sm">
          <span className="text-gray-600">{t.currentLanguage}:</span>
          <span>{lang}</span>
          <Link href={lang === "es" ? "/en" : "/es"} className="text-blue-600 hover:underline">
            {t.changeLanguage}
          </Link>
        </nav>
      </div>
      {characters.length === 0 ? (
        <p className="text-gray-600">{t.error}</p>
      ) : (
        <CharacterList characters={characters} lang={lang} />
      )}
    </div>
  );
}
