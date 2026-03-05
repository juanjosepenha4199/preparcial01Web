import type { Locale } from "@/lib/dictionaries";

const legales: Record<Locale, string> = {
  es: "© Harry Potter - HarryPotterApp. Reservados todos los derechos.",
  en: "© Harry Potter - HarryPotterApp. All rights reserved.",
};

export default function Footer({ locale = "es" }: { locale?: Locale }) {
  return (
    <footer
      className="py-4 px-4 text-center text-sm text-gray-800"
      style={{ backgroundColor: "#BBCCBB" }}
    >
      {legales[locale]}
    </footer>
  );
}
