import Link from "next/link";
import Image from "next/image";
import soumtechLogo from "@/assets/logos/soumtech-logo.svg";

export function AuthHeader() {
  return (
    <header className="relative z-10 flex justify-center px-4 pt-8 sm:pt-10">

      <Link href="/" >
      <Image
        src={soumtechLogo}
        alt="SoumTech"
        width={220}
        height={90}
        priority
        className="h-auto w-36 sm:w-44"
      />
      </Link>

    </header>
  );
}
