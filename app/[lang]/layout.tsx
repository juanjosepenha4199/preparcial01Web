import { hasLocale } from "@/lib/dictionaries";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Preparcial I18N",
  description: "Internacionalización con Next.js",
};

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <>{children}</>;
}
