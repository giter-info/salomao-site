import Image from "next/image";
import Link from "next/link";
import {
    FaArrowRight,
    FaBalanceScale,
    FaCheckCircle,
    FaUserMd,
    FaWhatsapp,
} from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import GoldMesh from "@/app/components/layout/GoldMesh";
import DailyRoutineTimeline from "@/app/components/shared/DailyRoutineTimeline";
import UnitCard from "@/app/components/shared/UnitCard";
import FaqAccordion from "@/app/components/shared/FaqAccordion";
import EmergencyNotice from "@/app/components/shared/EmergencyNotice";
import { ADMISSION_STEPS, SERVICES_CONFIG } from "@/app/config/services.config";
import { getActiveUnitsByService, getUpcomingUnitsByService } from "@/app/config/units.config";
import { getFeaturedFaq } from "@/app/config/faq.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

export default function ServicePageTemplate({ serviceKey }) {
    const service = SERVICES_CONFIG[serviceKey];
    if (!service) return null;

    const activeUnits = getActiveUnitsByService(serviceKey);
    const upcomingUnits = getUpcomingUnitsByService(serviceKey);
    const featuredFaqs = getFeaturedFaq(serviceKey.toLowerCase());
    const whatsappUrl = buildWhatsappUrl(service.whatsappMsg);

    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Serviços", href: "/#servicos" },
                    { label: service.name },
                ]}
            />
            <ServiceSubnav serviceKey={serviceKey} />

            {/* 1. Hero da Modalidade (único <h1>) */}
            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-24 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src={service.heroBg}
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
                    <BrandLogo variant="emblem" forceTheme="dark" showSlogan priority className="mb-7" />

                    <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        {service.eyebrow}
                    </span>

                    <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
                        {service.h1}
                    </h1>

                    <p className="text-brand-offwhite/85 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mt-6">
                        {service.subtitle}
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-9">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm sm:text-base px-8"
                        >
                            <FaWhatsapp aria-hidden="true" size={18} />
                            <span>{service.ctaPrimary}</span>
                        </a>
                        <Link href={service.secondaryHref} className="btn-outline-dark text-sm sm:text-base px-8">
                            <span>{service.ctaSecondary}</span>
                            <FaArrowRight aria-hidden="true" size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. Para quem é este serviço */}
            <section id="sobre" aria-labelledby="para-quem-heading" className="bg-brand-offwhite dark:bg-brand-green-dark py-20 scroll-mt-24">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-5 space-y-4">
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Perfil Atendido
                            </span>
                            <h2 id="para-quem-heading" className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite leading-tight">
                                {service.whoIsItForTitle}
                            </h2>
                            <p className="text-brand-ink/80 dark:text-brand-offwhite/85 text-base leading-relaxed">
                                {service.whoIsItForIntro}
                            </p>
                            <div className="flex flex-wrap gap-3 pt-2">
                                {service.extraLinks.map((lnk) => (
                                    <Link
                                        key={lnk.href}
                                        href={lnk.href}
                                        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green dark:text-brand-gold-light hover:underline"
                                    >
                                        <span>{lnk.label}</span>
                                        <FaArrowRight aria-hidden="true" size={11} />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                            {service.whoIsItForItems.map((item) => (
                                <div key={item} className="surface-card p-6 flex items-start gap-3.5">
                                    <FaCheckCircle
                                        aria-hidden="true"
                                        className="text-brand-gold-text dark:text-brand-gold shrink-0 mt-1"
                                        size={18}
                                    />
                                    <p className="text-sm sm:text-base text-brand-ink/85 dark:text-brand-offwhite/85 leading-relaxed">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Diferenciais do Serviço */}
            <section aria-labelledby="service-diff-heading" className="bg-brand-green text-brand-offwhite py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                            Cuidado no Dia a Dia
                        </span>
                        <h2 id="service-diff-heading" className="font-serif text-3xl sm:text-4xl font-bold text-white mt-3">
                            Diferenciais da {service.name}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {service.differentials.map((diff) => (
                            <div key={diff} className="glass-card p-6 flex items-start gap-3.5">
                                <FaCheckCircle aria-hidden="true" className="text-brand-gold-light shrink-0 mt-1" size={17} />
                                <p className="text-sm sm:text-base text-brand-offwhite/90 leading-relaxed">{diff}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Rotina Diária */}
            <DailyRoutineTimeline
                title={`Como é um dia na ${service.name}`}
                subtitle="Rotina humanizada, acolhimento 24 horas e convivência comunitária respeitando o ritmo individual de cada morador."
            />

            {/* 5. Equipe Multidisciplinar e Base Normativa */}
            <section aria-labelledby="equipe-normas-heading" className="bg-white dark:bg-brand-green/60 py-20 border-y border-brand-divider dark:border-brand-gold/20">
                <div className="container mx-auto px-4 max-w-6xl space-y-16">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <FaUserMd aria-hidden="true" className="text-brand-gold-text dark:text-brand-gold-light" size={20} />
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Equipe de Referência
                            </span>
                        </div>
                        <h2 id="equipe-normas-heading" className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mb-8">
                            Acompanhamento multidisciplinar 24 horas
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {service.team.map((member) => (
                                <div key={member.role} className="surface-card p-6">
                                    <h3 className="font-serif text-lg font-bold text-brand-green dark:text-brand-gold-light mb-2">
                                        {member.role}
                                    </h3>
                                    <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                                        {member.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <FaBalanceScale aria-hidden="true" className="text-brand-gold-text dark:text-brand-gold-light" size={20} />
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Enquadramento Legal e Normativo
                            </span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green dark:text-brand-offwhite mb-6">
                            Base normativa para famílias e gestores públicos
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {service.normativeBasis.map((norm) => (
                                <div
                                    key={norm.code}
                                    className="rounded-3xl bg-brand-offwhite dark:bg-brand-green-dark border border-brand-divider dark:border-brand-gold/25 p-6"
                                >
                                    <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green mb-3">
                                        {norm.code}
                                    </span>
                                    <h4 className="font-serif text-lg font-bold text-brand-green dark:text-brand-offwhite mb-2">
                                        {norm.title}
                                    </h4>
                                    <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                                        {norm.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Passo a Passo da Admissão */}
            <section aria-labelledby="service-steps-heading" className="bg-brand-green text-brand-offwhite py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                            Como Iniciar
                        </span>
                        <h2 id="service-steps-heading" className="font-serif text-3xl sm:text-4xl font-bold text-white mt-3">
                            Etapas para admissão na {service.name}
                        </h2>
                    </div>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ADMISSION_STEPS.map((item) => (
                            <li key={item.step} className="glass-card p-6">
                                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-gold text-brand-green font-serif text-lg font-bold mb-4">
                                    {item.step}
                                </span>
                                <h3 className="font-serif text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-brand-offwhite/80 leading-relaxed">{item.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 7. Unidades desta Modalidade (SSOT) */}
            <section aria-labelledby="service-units-heading" className="bg-brand-offwhite dark:bg-brand-green-dark py-20">
                <div className="container mx-auto px-4 max-w-6xl space-y-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Estrutura Física
                            </span>
                            <h2 id="service-units-heading" className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mt-2">
                                Unidades de {service.name}
                            </h2>
                        </div>
                        <Link href={`/unidades?servico=${serviceKey}`} className="btn-secondary text-sm self-start">
                            <span>Ver todas no mapa de unidades</span>
                            <FaArrowRight aria-hidden="true" size={12} />
                        </Link>
                    </div>

                    <div className={`grid grid-cols-1 ${activeUnits.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : "max-w-xl"} gap-8`}>
                        {activeUnits.map((unit) => (
                            <UnitCard key={unit.slug} unit={unit} />
                        ))}
                    </div>

                    {upcomingUnits.length > 0 && (
                        <div className="pt-4">
                            <h3 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light mb-5">
                                Em expansão ({service.shortName} — Em breve)
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {upcomingUnits.map((unit) => (
                                    <UnitCard key={unit.slug} unit={unit} showRegulatory={false} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* 8. FAQ Contextual + Aviso de Emergência */}
            <section aria-labelledby="service-faq-heading" className="bg-white dark:bg-brand-green/60 py-20 border-t border-brand-divider dark:border-brand-gold/20">
                <div className="container mx-auto px-4 max-w-4xl space-y-12">
                    <div>
                        <div className="text-center mb-10">
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Dúvidas Frequentes
                            </span>
                            <h2 id="service-faq-heading" className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mt-2">
                                Principais perguntas sobre {service.shortName}
                            </h2>
                        </div>

                        <FaqAccordion items={featuredFaqs} defaultOpenFirst />

                        <div className="text-center mt-8">
                            <Link
                                href={`/faq?categoria=${serviceKey.toLowerCase()}`}
                                className="btn-secondary text-sm"
                            >
                                <span>Ver todas as dúvidas frequentes</span>
                                <FaArrowRight aria-hidden="true" size={12} />
                            </Link>
                        </div>
                    </div>

                    <EmergencyNotice />
                </div>
            </section>
        </>
    );
}
