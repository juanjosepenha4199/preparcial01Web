import { headers } from "next/headers";
import "./globals.css";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import type { Locale } from "@/lib/dictionaries";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const h = await headers();
  const lang = (h.get("x-next-locale") ?? "es") as Locale;
  return (
    <html lang={lang}>
      <body>
        <Header homeHref={`/${lang}`} />
        <main style={{ backgroundColor: "#e0e0e0", minHeight: "60vh" }}>
          {children}
        </main>
        <Footer locale={lang} />
      </body>
    </html>
  );
}
