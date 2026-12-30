import Image from "next/image";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";
import MateriaisGridComponent from "@/app/components/rt/materiais/GridComponent";

export default function MateriaisPageComponent() {
    return (
        <>
            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/bg-rt.webp"
                        alt=""
                        aria-hidden="true"
                        fill
                        priority
                        className="object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-green-dark/95 via-brand-green/92 to-brand-green-dark/95" />
                </div>
                <GoldMesh />

                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <BrandLogo variant="emblem" forceTheme="dark" className="mb-6" />
                    <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        Biblioteca Técnica e Legal
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
                        Materiais Úteis e Base Normativa
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Consulte as leis, portarias ministeriais e resoluções que fundamentam os Serviços Residenciais Terapêuticos (RAPS/SUS) e as Residências Inclusivas (SUAS).
                    </p>
                </div>
            </section>

            <section className="py-16 sm:py-20 bg-brand-offwhite dark:bg-brand-green-dark">
                <div className="container mx-auto px-4 max-w-5xl">
                    <MateriaisGridComponent />
                </div>
            </section>
        </>
    );
}
