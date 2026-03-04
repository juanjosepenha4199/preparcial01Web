import { headers } from "next/headers";
import "./globals.css";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const h = await headers();
  const lang = h.get("x-next-locale") ?? "es";
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
