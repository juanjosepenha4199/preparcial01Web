import Link from "next/link";
import Image from "next/image";

const LOGO =
  "https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png";

export default function Header({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <header
      className="flex flex-col items-center py-4"
      style={{ backgroundColor: "#FDB608" }}
    >
      <Link href={homeHref}>
        <Image
          src={LOGO}
          alt="Logo Harry Potter - HarryPotterApp"
          width={180}
          height={72}
          priority
          unoptimized
        />
      </Link>
      <nav className="mt-2 flex gap-3 text-sm font-normal text-black">
        <Link href="/en">EN</Link>
        <Link href="/es">ES</Link>
      </nav>
    </header>
  );
}
