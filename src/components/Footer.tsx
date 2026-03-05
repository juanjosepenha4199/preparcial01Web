import type { Locale } from "@/lib/dictionaries";

const copyright: Record<Locale, string> = {
  es: "© 2024 Harry Potter App. Todos los derechos reservados.",
  en: "© 2024 Harry Potter App. All rights reserved.",
};
const developed: Record<Locale, string> = {
  es: "Desarrollado para: ISIS3710",
  en: "Developed for: ISIS3710",
};

export default function Footer({ locale = "es" }: { locale?: Locale }) {
  return (
    <footer
      className="py-4 px-4 flex justify-between items-center text-sm text-gray-700"
      style={{ backgroundColor: "#BBCCBB" }}
    >
      <span>{copyright[locale]}</span>
      <span>{developed[locale]}</span>
    </footer>
  );
}
