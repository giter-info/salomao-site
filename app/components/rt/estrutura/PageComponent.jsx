import Image from "next/image";
import Link from "next/link";
import {
    FaArrowLeft,
    FaExternalLinkAlt,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaWhatsapp,
} from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

export default function EstruturaPageComponent({ unit }) {
    if (!unit) return null;

    const bgImage = unit.serviceType === "SRI" ? "/bg-ri.webp" : "/bg-rt.webp";

    return (
        <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <Image
                    src={bgImage}
                    alt=""
                    aria-hidden="true"
                    fill
                    priority
                    className="object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-green-dark/95 via-brand-green/92 to-brand-green-dark/95" />
            </div>
            <GoldMesh />

            <div className="container mx-auto px-4 max-w-4xl text-center relative z-10 space-y-5">
                <BrandLogo variant="emblem" forceTheme="dark" />

                <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light">
                    {unit.serviceLabel} · {unit.city}/{unit.state}
                </span>

                <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                    Estrutura — {unit.name}
                </h1>

                <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto">
                    {unit.summary}
                </p>

                <p className="inline-flex items-center justify-center gap-2 text-sm text-brand-gold-light font-medium">
                    <FaMapMarkerAlt aria-hidden="true" />
                    <span>{unit.fullAddress}</span>
                </p>

                {unit.regulatory && (
                    <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-brand-green-dark/80 border border-brand-gold/30 text-xs sm:text-sm text-brand-offwhite/90 space-y-1">
                        <p className="font-bold text-brand-gold-light inline-flex items-center gap-2">
                            <FaShieldAlt aria-hidden="true" /> {unit.regulatory.razaoSocial}
                        </p>
                        <p>
                            <strong>CNPJ:</strong> {unit.regulatory.cnpj} · <strong>CNES:</strong> {unit.regulatory.cnes} ·{" "}
                            <strong>Alvará Sanitário:</strong> {unit.regulatory.alvaraSanitario}
                        </p>
                    </div>
                )}

                <div className="flex flex-wrap justify-center gap-3 pt-3">
                    <a
                        href={buildWhatsappUrl(unit.whatsMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm"
                    >
                        <FaWhatsapp aria-hidden="true" size={17} />
                        <span>Agendar visita nesta unidade</span>
                    </a>
                    <a
                        href={unit.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-dark text-sm"
                    >
                        <span>Abrir no Google Maps</span>
                        <FaExternalLinkAlt aria-hidden="true" size={12} />
                    </a>
                    <Link href="/unidades" className="btn-outline-dark text-sm">
                        <FaArrowLeft aria-hidden="true" size={12} />
                        <span>Todas as unidades</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export function EstruturaContent({ children }) {
    return (
        <section id="estrutura-grid" className="bg-brand-offwhite dark:bg-brand-green-dark py-16 sm:py-20 scroll-mt-20">
            <div className="container mx-auto px-4 max-w-6xl">{children}</div>
        </section>
    );
}
