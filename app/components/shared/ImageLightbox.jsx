"use client";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

export default function ImageLightbox({ images = [], initialIndex = 0, isOpen = false, onClose }) {
    const [offset, setOffset] = useState(0);
    const len = images.length;
    const currentIndex = len > 0 ? (((initialIndex + offset) % len) + len) % len : 0;

    const handleClose = useCallback(() => {
        setOffset(0);
        onClose?.();
    }, [onClose]);

    const handlePrev = useCallback(() => {
        setOffset((prev) => prev - 1);
    }, []);

    const handleNext = useCallback(() => {
        setOffset((prev) => prev + 1);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") handleClose();
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, handleClose, handlePrev, handleNext]);

    if (!isOpen || images.length === 0) return null;

    const currentImage = images[currentIndex];

    return (
        <AnimatePresence>
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Galeria ampliada de fotos da unidade"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 backdrop-blur-md z-[150] flex flex-col items-center justify-center"
                onClick={handleClose}
            >
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white/85 z-[160] px-4 pointer-events-none">
                    <span className="text-sm font-semibold select-none">
                        {currentIndex + 1} / {images.length}
                    </span>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleClose();
                        }}
                        aria-label="Fechar galeria (Esc)"
                        className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 text-white hover:text-brand-gold-light bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <FaTimes aria-hidden="true" className="text-xl" />
                    </button>
                </div>

                <div
                    className="relative w-full max-w-5xl h-[70vh] flex items-center justify-center px-4"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Foto anterior"
                        className="absolute left-4 sm:left-6 z-[160] inline-flex items-center justify-center w-12 h-12 text-white hover:text-brand-gold-light bg-black/50 hover:bg-black/75 rounded-full transition-colors border border-white/15"
                    >
                        <FaChevronLeft aria-hidden="true" className="text-xl" />
                    </button>

                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        className="relative w-full h-full select-none"
                    >
                        <Image
                            src={currentImage.src}
                            alt={currentImage.alt || "Foto da estrutura da unidade"}
                            fill
                            className="object-contain"
                            priority
                            sizes="(max-width: 1024px) 100vw, 1024px"
                        />
                    </motion.div>

                    <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Próxima foto"
                        className="absolute right-4 sm:right-6 z-[160] inline-flex items-center justify-center w-12 h-12 text-white hover:text-brand-gold-light bg-black/50 hover:bg-black/75 rounded-full transition-colors border border-white/15"
                    >
                        <FaChevronRight aria-hidden="true" className="text-xl" />
                    </button>
                </div>

                {currentImage.alt && (
                    <div className="absolute bottom-6 left-4 right-4 text-center text-white/90 pointer-events-none px-6">
                        <p className="bg-black/60 backdrop-blur-sm px-6 py-2.5 rounded-full inline-block max-w-xl text-sm font-medium border border-white/15">
                            {currentImage.alt}
                        </p>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
