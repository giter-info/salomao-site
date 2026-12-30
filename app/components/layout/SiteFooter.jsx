import Link from "next/link";
import { FaEnvelope, FaFacebook, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import { SITE_CONFIG } from "@/app/config/site.config";
import { ACTIVE_UNITS, getActiveCities } from "@/app/config/units.config";
import { FOOTER_LINKS } from "@/app/config/navigation.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

const WHATSAPP_URL = buildWhatsappUrl();

export default function SiteFooter() {
    const currentYear = new Date().getFullYear();
    const activeCitiesText = `${getActiveCities().map((c) => c.city).join(" · ")} — SC`;

    return (
        <footer className="bg-brand-offwhite dark:bg-brand-green text-brand-ink dark:text-brand-offwhite border-t border-brand-divider dark:border-brand-gold/25 pt-16 pb-8 transition-colors duration-300 no-print">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                    {/* Coluna 1 — Institucional */}
                    <div className="space-y-4">
                        <Link
                            href="/"
                            aria-label="Rede Salomão — Início"
                            className="inline-flex items-center rounded-xl"
                        >
                            <BrandLogo variant="footer" />
                        </Link>
                        <p className="font-script text-2xl text-brand-green dark:text-brand-gold-light">
                            {SITE_CONFIG.slogan}
                        </p>
                        <p className="text-sm text-brand-ink/75 dark:text-brand-offwhite/80 leading-relaxed">
                            Acolhimento residencial especializado em Saúde Mental (SRT) e Inclusão Social para Pessoas com Deficiência (SRI) em Santa Catarina.
                        </p>

                        {(SITE_CONFIG.legal.razaoSocial || SITE_CONFIG.legal.cnpj) && (
                            <p className="text-xs text-brand-ink/65 dark:text-brand-offwhite/65 leading-relaxed pt-1">
                                {SITE_CONFIG.legal.razaoSocial}
                                {SITE_CONFIG.legal.razaoSocial && SITE_CONFIG.legal.cnpj ? " — " : ""}
                                {SITE_CONFIG.legal.cnpj ? `CNPJ: ${SITE_CONFIG.legal.cnpj}` : ""}
                            </p>
                        )}

                        <div className="flex items-center gap-3 pt-2">
                            {SITE_CONFIG.socials.map((social) => {
                                const Icon = social.icon === "facebook" ? FaFacebook : FaInstagram;
                                return (
                                    <a
                                        key={social.id}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        title={social.label}
                                        className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-brand-green/20 dark:border-brand-gold/30 text-brand-green dark:text-brand-offwhite hover:bg-brand-green hover:text-brand-offwhite dark:hover:bg-brand-gold dark:hover:text-brand-green transition-colors"
                                    >
                                        <Icon aria-hidden="true" size={18} />
                                    </a>
                                );
                            })}
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp — Rede Salomão"
                                title="WhatsApp — Rede Salomão"
                                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-brand-green/20 dark:border-brand-gold/30 text-brand-green dark:text-brand-offwhite hover:bg-brand-green hover:text-brand-offwhite dark:hover:bg-brand-gold dark:hover:text-brand-green transition-colors"
                            >
                                <FaWhatsapp aria-hidden="true" size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Coluna 2 — Serviços */}
                    <div>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green dark:text-brand-gold-light mb-5">
                            Serviços
                        </h2>
                        <ul className="space-y-2.5">
                            {FOOTER_LINKS.servicos.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center py-1 text-sm text-brand-ink/80 dark:text-brand-offwhite/85 hover:text-brand-green dark:hover:text-brand-gold-light font-medium transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Coluna 3 — Unidades e Contato (SSOT) */}
                    <div>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green dark:text-brand-gold-light mb-5">
                            Unidades e Contato
                        </h2>
                        <ul className="space-y-2.5 mb-5">
                            {ACTIVE_UNITS.map((unit) => (
                                <li key={unit.slug}>
                                    <Link
                                        href={unit.structurePath}
                                        className="inline-flex items-start gap-2 py-0.5 text-sm text-brand-ink/80 dark:text-brand-offwhite/85 hover:text-brand-green dark:hover:text-brand-gold-light transition-colors"
                                    >
                                        <FaMapMarkerAlt
                                            aria-hidden="true"
                                            className="mt-1 shrink-0 text-brand-gold-text dark:text-brand-gold"
                                            size={13}
                                        />
                                        <span>
                                            <strong className="font-semibold">{unit.shortLabel} {unit.city}</strong>
                                            <span className="text-brand-ink/65 dark:text-brand-offwhite/65"> — {unit.neighborhood}</span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/unidades"
                                    className="inline-flex items-center py-1 text-sm font-bold text-brand-green dark:text-brand-gold-light hover:underline"
                                >
                                    Ver todas as unidades (e expansão) →
                                </Link>
                            </li>
                        </ul>

                        <div className="space-y-2 pt-3 border-t border-brand-divider dark:border-brand-gold/20 text-sm">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-brand-ink/85 dark:text-brand-offwhite/90 hover:text-brand-green dark:hover:text-brand-gold-light font-semibold"
                            >
                                <FaWhatsapp aria-hidden="true" className="text-brand-green dark:text-brand-gold-light shrink-0" />
                                <span>{SITE_CONFIG.phoneDisplay}</span>
                            </a>
                            <a
                                href={`mailto:${SITE_CONFIG.email}`}
                                className="flex items-center gap-2 text-brand-ink/80 dark:text-brand-offwhite/80 hover:text-brand-green dark:hover:text-brand-gold-light break-all"
                            >
                                <FaEnvelope aria-hidden="true" className="text-brand-gold-text dark:text-brand-gold shrink-0" />
                                <span>{SITE_CONFIG.email}</span>
                            </a>
                        </div>
                    </div>

                    {/* Coluna 4 — Institucional e Ecossistema */}
                    <div>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green dark:text-brand-gold-light mb-5">
                            Institucional e Ecossistema
                        </h2>
                        <ul className="space-y-2.5">
                            {FOOTER_LINKS.institucional.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center py-1 text-sm text-brand-ink/80 dark:text-brand-offwhite/85 hover:text-brand-green dark:hover:text-brand-gold-light font-medium transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-5 p-3.5 rounded-2xl bg-brand-green/5 dark:bg-brand-green-dark/70 border border-brand-divider dark:border-brand-gold/20">
                            <p className="text-xs text-brand-ink/75 dark:text-brand-offwhite/75 leading-relaxed">
                                <strong className="text-brand-green dark:text-brand-gold-light">Urgência psiquiátrica?</strong>{" "}
                                Em surto agudo, acione o <strong>SAMU 192</strong>, <strong>UPA/CAPS</strong> ou <strong>CVV 188</strong>.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Rodapé Legal Padronizado */}
                <div className="mt-12 pt-6 border-t border-brand-divider dark:border-brand-gold/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-ink/70 dark:text-brand-offwhite/75">
                    <p className="text-center sm:text-left">
                        © {currentYear} {SITE_CONFIG.legal.copyrightOwner}. Todos os direitos reservados.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link href="/privacidade" className="hover:text-brand-green dark:hover:text-brand-gold-light hover:underline">
                            Política de Privacidade (LGPD)
                        </Link>
                        <span aria-hidden="true">•</span>
                        <span>{activeCitiesText}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
