
import Image from "next/image";

import infathLogo from "@/assets/logos/infath-logo.svg";
import regaLogo from "@/assets/logos/rega-logo.png";

export function HomeHero() {
  return (
    <section className="pt-5">
      <div className="relative flex min-h-[400px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#142344] px-5 py-12 text-center text-white sm:min-h-[460px] lg:min-h-[490px]">
        {/* Hero Background */}
        <div className="absolute inset-0 bg-[url('@/assets/images/auth/auth-background.png')] bg-cover bg-center" />

        <div className="absolute inset-0 bg-[#101D3A]/55" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-4xl mb-10">
          <h1 className="text-3xl font-bold leading-relaxed sm:text-4xl lg:text-5xl">
            أضف سومك تك وين ما كنت!
          </h1>

          <p className="mt-5 text-lg leading-7 text-white/90 lg:text-base">
            منصة سوم تك تجمع لك بين عرض العقارات والمشاركة في المزاد
            التسهلية وسريعة في بيئة إلكترونية موثوقة.
          </p>
        </div>

        {/* Authorities */}
        <div className="absolute bottom-0 z-10 flex w-full max-w-[450px] items-center justify-center gap-9 rounded-t-2xl bg-[#93a1c2]/5 px-5 py-5 backdrop-blur-md sm:gap-12">
        <Image
            src={regaLogo}
            alt="الهيئة العامة للعقار"
            width={110}
            height={55}
            className="h-11 w-auto object-contain sm:h-13"
        />

        <Image
            src={infathLogo}
            alt="إنفاذ"
            width={110}
            height={55}
            className="h-11 w-auto object-contain sm:h-13"
        />
        </div>
      </div>
    </section>
  );
}
