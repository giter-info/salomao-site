"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";

export default function AboutHeroSection() {
    const scrollToContent = () => {
        document.getElementById("about-content")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative bg-brand-green text-brand-offwhite py-20 sm:py-28 flex items-center overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/bg-hands.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    priority
                    className="object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-green-dark/95 via-brand-green/90 to-brand-green-dark/95" />
            </div>

            <GoldMesh />

            <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center"
                >
                    <BrandLogo variant="emblem" forceTheme="dark" showSlogan priority className="mb-7" />

                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        Nossa História e Propósito
                    </span>

                    <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white leading-tight">
                        Sobre a Rede Salomão
                    </h1>

                    <p className="text-brand-offwhite/85 text-base sm:text-xl max-w-2xl mx-auto mt-5 leading-relaxed">
                        Uma rede catarinense dedicada ao cuidado especializado, à inclusão social e ao acolhimento residencial humanizado em todas as etapas da jornada.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToContent}
                        className="mt-9 btn-outline-dark text-sm"
                    >
                        <span>Conheça nossa essência</span>
                        <FaChevronDown aria-hidden="true" size={13} />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
