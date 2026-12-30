"use client";
import { useState } from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import ImageLightbox from "@/app/components/shared/ImageLightbox";
import { PLACEHOLDER_UNIT_IMAGE } from "@/app/config/units.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

export default function EstruturaGridComponent({ images = [], unit = null }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    if (!images || images.length === 0) {
        return (
            <div className="max-w-3xl mx-auto surface-card overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center">
                <div className="relative h-72 md:h-full min-h-[260px] bg-brand-offwhite dark:bg-brand-green-dark">
                    <Image
                        src={unit?.coverImage || PLACEHOLDER_UNIT_IMAGE}
                        alt={unit?.coverAlt || "Novas fotos da estrutura em breve"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 400px"
                    />
                </div>
                <div className="p-8 space-y-4">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                        Galeria em Atualização
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-offwhite">
                        Novas fotos internas em breve
                    </h2>
                    <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                        Esta unidade já está em pleno funcionamento 24 horas. Enquanto atualizamos a galeria fotográfica oficial no portal, você pode agendar uma visita presencial ou solicitar vídeos recentes com nossa equipe.
                    </p>
                    <a
                        href={buildWhatsappUrl(unit?.whatsMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm"
                    >
                        <FaWhatsapp aria-hidden="true" size={16} />
                        <span>Solicitar visita ou fotos no WhatsApp</span>
                    </a>
                </div>
            </div>
        );
    }

    const handleImageClick = (index) => {
        setSelectedIndex(index);
        setIsOpen(true);
    };

    return (
        <>
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
                {images.map((image, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => handleImageClick(index)}
                        aria-label={`Ampliar foto: ${image.alt || `Imagem ${index + 1}`}`}
                        className="block w-full break-inside-avoid mb-5 rounded-2xl overflow-hidden border border-brand-divider dark:border-brand-gold/25 hover:border-brand-gold shadow-sm hover:shadow-xl transition-all duration-300 text-left group"
                    >
                        <Image
                            className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                            src={image.src}
                            alt={image.alt || `Foto da estrutura ${index + 1}`}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                    </button>
                ))}
            </div>

            <ImageLightbox
                images={images}
                initialIndex={selectedIndex}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
}
