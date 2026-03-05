import Link from "next/link";
import Image from "next/image";

const LOGO_URL =
  "https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png";

export default function Header({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <header
      className="flex justify-center items-center py-4"
      style={{ backgroundColor: "#FDB608" }}
    >
      <Link href={homeHref} className="flex justify-center">
        <Image
          src={LOGO_URL}
          alt="Harry Potter voldemort - logo HarryPotterApp"
          width={200}
          height={80}
          priority
          unoptimized
        />
      </Link>
    </header>
  );
}
