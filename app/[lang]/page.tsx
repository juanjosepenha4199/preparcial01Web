import Link from "next/link";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = await getDictionary(lang as Locale);

  return (
    <main>
      <h1>{t.welcome}</h1>
      <p>{t.description}</p>
      <p>
        <strong>{t.currentLanguage}:</strong> {lang}
      </p>
      <nav>
        <Link href={`/${lang}/profile`}>{t.profile}</Link>
        <Link href={lang === "es" ? "/en" : "/es"}>{t.changeLanguage}</Link>
      </nav>
    </main>
  );
}
