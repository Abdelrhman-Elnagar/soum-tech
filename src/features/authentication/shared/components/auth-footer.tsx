
import Image from "next/image";
import infathLogo from "@/assets/logos/infath-logo.svg";
import regaLogo from "@/assets/logos/rega-logo.png";

export function AuthFooter() {
  return (
    <footer className="relative z-10 flex items-center justify-center gap-8 px-4 pb-6 pt-4 sm:gap-12 sm:pb-8">
      <Image
        src={infathLogo}
        alt="Nafath"
        width={140}
        height={55}
        className="h-9 w-auto object-contain sm:h-11"
      />

      <Image
        src={regaLogo}
        alt="Real Estate General Authority"
        width={140}
        height={55}
        className="h-10 w-auto object-contain sm:h-12"
      />
    </footer>
  );
}
