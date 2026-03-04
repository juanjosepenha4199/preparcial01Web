import Link from "next/link";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { notFound } from "next/navigation";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = await getDictionary(lang as Locale);

  return (
    <main>
      <h1>{t.profile}</h1>
      <p>
        {t.currentLanguage}: {lang}
      </p>
      <Link href={`/${lang}`}>{t.home}</Link>
    </main>
  );
}
