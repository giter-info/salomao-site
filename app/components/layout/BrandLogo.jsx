import Image from "next/image";
import logoDark from "@/app/images/layout/logo-rede-dark.webp";
import logoLight from "@/app/images/layout/logo-rede-light.webp";

/**
 * Componente oficial de marca da Rede Salomão (Manual v1.0).
 * Renderiza o emblema circular com alternância limpa light/dark sem duplicar texto acessível.
 * O elemento interativo pai (<Link aria-label="Rede Salomão — Início">) fornece o nome acessível único.
 */
export default function BrandLogo({
    variant = "header",
    forceTheme = null,
    showSlogan = false,
    priority = false,
    className = "",
}) {
    if (variant === "emblem") {
        const useDark = forceTheme !== "light";
        return (
            <div className={`inline-flex flex-col items-center ${className}`}>
                <div className="relative rounded-full shadow-xl ring-1 ring-brand-gold/30 p-1">
                    {forceTheme ? (
                        <Image
                            src={useDark ? logoDark : logoLight}
                            alt=""
                            aria-hidden="true"
                            width={144}
                            height={144}
                            priority={priority}
                            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-contain"
                        />
                    ) : (
                        <>
                            <Image
                                src={logoLight}
                                alt=""
                                aria-hidden="true"
                                width={144}
                                height={144}
                                priority={priority}
                                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-contain dark:hidden"
                            />
                            <Image
                                src={logoDark}
                                alt=""
                                aria-hidden="true"
                                width={144}
                                height={144}
                                priority={priority}
                                className="hidden dark:block w-28 h-28 sm:w-36 sm:h-36 rounded-full object-contain"
                            />
                        </>
                    )}
                </div>
                {showSlogan && (
                    <span
                        aria-hidden="true"
                        className={`mt-3 font-script text-2xl sm:text-3xl tracking-wide ${
                            useDark ? "text-brand-gold-light" : "text-brand-green dark:text-brand-gold-light"
                        }`}
                    >
                        Respeitando o normal de cada um
                    </span>
                )}
            </div>
        );
    }

    const isFooter = variant === "footer";
    const sizeClass = isFooter ? "w-12 h-12" : "w-10 h-10 sm:w-11 sm:h-11";
    const imgSize = isFooter ? 48 : 44;

    return (
        <span className={`inline-flex items-center gap-3 select-none ${className}`} aria-hidden="true">
            {forceTheme === "dark" ? (
                <Image
                    src={logoDark}
                    alt=""
                    width={imgSize}
                    height={imgSize}
                    priority={priority}
                    className={`${sizeClass} rounded-full object-contain shrink-0`}
                />
            ) : forceTheme === "light" ? (
                <Image
                    src={logoLight}
                    alt=""
                    width={imgSize}
                    height={imgSize}
                    priority={priority}
                    className={`${sizeClass} rounded-full object-contain shrink-0`}
                />
            ) : (
                <>
                    <Image
                        src={logoLight}
                        alt=""
                        width={imgSize}
                        height={imgSize}
                        priority={priority}
                        className={`${sizeClass} rounded-full object-contain shrink-0 dark:hidden`}
                    />
                    <Image
                        src={logoDark}
                        alt=""
                        width={imgSize}
                        height={imgSize}
                        priority={priority}
                        className={`hidden dark:block ${sizeClass} rounded-full object-contain shrink-0`}
                    />
                </>
            )}

            <span className="flex flex-col leading-none">
                <span
                    className={`font-sans text-[10px] font-bold uppercase tracking-[0.28em] ${
                        forceTheme === "dark"
                            ? "text-brand-gold-light"
                            : "text-brand-gold-text dark:text-brand-gold-light"
                    }`}
                >
                    REDE
                </span>
                <span
                    className={`font-serif text-lg sm:text-xl font-bold tracking-wide ${
                        forceTheme === "dark"
                            ? "text-brand-offwhite"
                            : "text-brand-green dark:text-brand-offwhite"
                    }`}
                >
                    SALOMÃO
                </span>
            </span>
        </span>
    );
}
