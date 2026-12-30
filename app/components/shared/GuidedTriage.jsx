"use client";
import { useState } from "react";
import Link from "next/link";
import {
    FaArrowLeft,
    FaArrowRight,
    FaBuilding,
    FaExclamationTriangle,
    FaHandHoldingHeart,
    FaHeart,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaRedo,
    FaUserFriends,
    FaWhatsapp,
} from "react-icons/fa";
import { buildTriageMessage, buildWhatsappUrl } from "@/app/config/whatsapp.config";
import { getActiveCities, UPCOMING_UNITS } from "@/app/config/units.config";

const NEEDS = [
    {
        id: "srt",
        label: "Saúde mental / pós-internação psiquiátrica",
        detail: "Pessoa com transtorno mental estável que precisa de moradia assistida 24h.",
        icon: FaHeart,
        serviceHref: "/residencial-terapeutico",
        serviceName: "Residencial Terapêutico (SRT)",
    },
    {
        id: "sri",
        label: "Pessoa com Deficiência (PcD — 18 a 59 anos)",
        detail: "Jovem ou adulto com deficiência que necessita de casa acessível e apoio contínuo.",
        icon: FaHandHoldingHeart,
        serviceHref: "/residencia-inclusiva",
        serviceName: "Residência Inclusiva (SRI)",
    },
    {
        id: "emergencia",
        label: "Surto psiquiátrico agudo ou emergência agora",
        detail: "Situação de crise imediata que exige atendimento médico ou socorro urgente.",
        icon: FaExclamationTriangle,
        isEmergency: true,
    },
];

const CITIES = [
    ...getActiveCities().map((c) => {
        const upcomingInCity = UPCOMING_UNITS.filter((u) => u.citySlug === c.citySlug).map((u) => u.shortLabel);
        const activeText = `${c.services.join(" e ")} ativo${c.services.length > 1 ? "s" : ""}`;
        const upcomingText = upcomingInCity.length ? ` · ${upcomingInCity.join(", ")} em breve` : "";
        return {
            id: c.citySlug,
            label: `${c.city} / SC`,
            detail: `${activeText}${upcomingText}`,
        };
    }),
    { id: "outra", label: "Outra cidade de Santa Catarina", detail: "Atendemos encaminhamentos de todo o estado" },
];

const PROFILES = [
    {
        id: "familiar",
        label: "Sou familiar ou responsável",
        detail: "Busco orientação, visita à unidade ou vaga para um ente querido.",
        icon: FaUserFriends,
    },
    {
        id: "gestor",
        label: "Sou gestor público / equipe RAPS, CAPS ou SUAS",
        detail: "Busco encaminhamento técnico, parceria municipal ou documentação.",
        icon: FaBuilding,
    },
];

export default function GuidedTriage() {
    const [step, setStep] = useState(1);
    const [selectedNeed, setSelectedNeed] = useState(null);
    const [selectedCity, setSelectedCity] = useState(null);
    const [selectedProfile, setSelectedProfile] = useState(null);

    const reset = () => {
        setStep(1);
        setSelectedNeed(null);
        setSelectedCity(null);
        setSelectedProfile(null);
    };

    const handleNeedSelect = (need) => {
        setSelectedNeed(need);
        if (need.isEmergency) {
            setStep(4);
        } else {
            setStep(2);
        }
    };

    const handleCitySelect = (city) => {
        setSelectedCity(city);
        setStep(3);
    };

    const handleProfileSelect = (profile) => {
        setSelectedProfile(profile);
        setStep(4);
    };

    const whatsappUrl =
        selectedNeed && !selectedNeed.isEmergency && selectedCity && selectedProfile
            ? buildWhatsappUrl(
                  buildTriageMessage({
                      needLabel: selectedNeed.label,
                      cityLabel: selectedCity.label,
                      profileLabel: selectedProfile.label,
                  })
              )
            : buildWhatsappUrl();

    return (
        <section
            id="triagem"
            aria-labelledby="triage-heading"
            className="bg-brand-green text-brand-offwhite py-20 sm:py-24 scroll-mt-20"
        >
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-10">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                        Triagem Guiada em 3 Passos
                    </span>
                    <h2 id="triage-heading" className="font-serif text-3xl sm:text-5xl font-bold text-white mt-3 mb-4">
                        Qual acolhimento é o ideal?
                    </h2>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto">
                        Responda 3 perguntas rápidas para descobrir o serviço mais adequado e iniciar o atendimento já direcionado no WhatsApp.
                    </p>
                </div>

                <div className="rounded-3xl bg-brand-green-dark/85 border border-brand-gold/30 shadow-2xl p-6 sm:p-10">
                    {/* Indicador de progresso */}
                    {step < 4 && (
                        <div className="flex items-center justify-between gap-4 mb-8">
                            <div className="flex items-center gap-2" aria-label={`Etapa ${step} de 3`}>
                                {[1, 2, 3].map((n) => (
                                    <span
                                        key={n}
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            n <= step ? "w-10 bg-brand-gold" : "w-5 bg-brand-offwhite/20"
                                        }`}
                                    />
                                ))}
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-light">
                                Passo {step} de 3
                            </span>
                        </div>
                    )}

                    {/* Passo 1 */}
                    {step === 1 && (
                        <div>
                            <h3 className="font-serif text-2xl text-white font-bold mb-6">
                                1. Quem precisa de cuidado neste momento?
                            </h3>
                            <div className="grid grid-cols-1 gap-4">
                                {NEEDS.map((need) => {
                                    const Icon = need.icon;
                                    return (
                                        <button
                                            key={need.id}
                                            type="button"
                                            onClick={() => handleNeedSelect(need)}
                                            className={`w-full text-left p-5 rounded-2xl border transition-all flex items-start gap-4 min-h-[44px] ${
                                                need.isEmergency
                                                    ? "bg-amber-950/40 border-amber-400/40 hover:border-amber-300 hover:bg-amber-950/60"
                                                    : "bg-brand-green/60 border-brand-gold/25 hover:border-brand-gold hover:bg-brand-green-light/70"
                                            }`}
                                        >
                                            <span
                                                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                                                    need.isEmergency
                                                        ? "bg-amber-400/20 text-amber-300"
                                                        : "bg-brand-gold/15 text-brand-gold-light"
                                                }`}
                                            >
                                                <Icon aria-hidden="true" size={18} />
                                            </span>
                                            <span className="flex-grow">
                                                <span className="block font-bold text-white text-base">
                                                    {need.label}
                                                </span>
                                                <span className="block text-sm text-brand-offwhite/75 mt-1">
                                                    {need.detail}
                                                </span>
                                            </span>
                                            <FaArrowRight
                                                aria-hidden="true"
                                                className="text-brand-gold-light mt-3 shrink-0"
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Passo 2 */}
                    {step === 2 && (
                        <div>
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold-light hover:underline mb-4 min-h-[36px]"
                            >
                                <FaArrowLeft aria-hidden="true" /> Voltar
                            </button>
                            <h3 className="font-serif text-2xl text-white font-bold mb-6">
                                2. Qual cidade ou região de interesse em Santa Catarina?
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {CITIES.map((city) => (
                                    <button
                                        key={city.id}
                                        type="button"
                                        onClick={() => handleCitySelect(city)}
                                        className="text-left p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/25 hover:border-brand-gold hover:bg-brand-green-light/70 transition-all flex items-start gap-3.5 min-h-[44px]"
                                    >
                                        <FaMapMarkerAlt
                                            aria-hidden="true"
                                            className="text-brand-gold-light mt-1 shrink-0"
                                            size={16}
                                        />
                                        <span>
                                            <span className="block font-bold text-white text-base">
                                                {city.label}
                                            </span>
                                            <span className="block text-xs text-brand-offwhite/75 mt-1">
                                                {city.detail}
                                            </span>
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Passo 3 */}
                    {step === 3 && (
                        <div>
                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold-light hover:underline mb-4 min-h-[36px]"
                            >
                                <FaArrowLeft aria-hidden="true" /> Voltar
                            </button>
                            <h3 className="font-serif text-2xl text-white font-bold mb-6">
                                3. Como você está entrando em contato?
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {PROFILES.map((profile) => {
                                    const Icon = profile.icon;
                                    return (
                                        <button
                                            key={profile.id}
                                            type="button"
                                            onClick={() => handleProfileSelect(profile)}
                                            className="text-left p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/25 hover:border-brand-gold hover:bg-brand-green-light/70 transition-all flex items-start gap-4 min-h-[44px]"
                                        >
                                            <span className="w-11 h-11 rounded-xl bg-brand-gold/15 text-brand-gold-light flex items-center justify-center shrink-0">
                                                <Icon aria-hidden="true" size={18} />
                                            </span>
                                            <span>
                                                <span className="block font-bold text-white text-base">
                                                    {profile.label}
                                                </span>
                                                <span className="block text-xs text-brand-offwhite/75 mt-1">
                                                    {profile.detail}
                                                </span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Resultado: Emergência */}
                    {step === 4 && selectedNeed?.isEmergency && (
                        <div role="status" className="space-y-6">
                            <div className="flex items-start gap-4">
                                <span className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                                    <FaExclamationTriangle aria-hidden="true" size={22} />
                                </span>
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                                        Orientação de Segurança Imediata
                                    </span>
                                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                                        Acione primeiro a rede de urgência
                                    </h3>
                                </div>
                            </div>

                            <p className="text-brand-offwhite/85 text-base leading-relaxed">
                                O Residencial Terapêutico e a Residência Inclusiva acolhem pessoas clinicamente estáveis e não realizam contenção ou internação de crise aguda. Para proteger seu familiar agora, acione:
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <a
                                    href="tel:192"
                                    className="p-4 rounded-2xl bg-brand-green border border-amber-300/40 hover:border-amber-300 transition-colors"
                                >
                                    <span className="flex items-center gap-2 font-bold text-amber-300 text-lg">
                                        <FaPhoneAlt aria-hidden="true" size={14} /> SAMU 192
                                    </span>
                                    <span className="block text-xs text-brand-offwhite/80 mt-1">
                                        Emergência médica e psiquiátrica 24h
                                    </span>
                                </a>
                                <a
                                    href="tel:188"
                                    className="p-4 rounded-2xl bg-brand-green border border-brand-gold/30 hover:border-brand-gold transition-colors"
                                >
                                    <span className="flex items-center gap-2 font-bold text-brand-gold-light text-lg">
                                        <FaPhoneAlt aria-hidden="true" size={14} /> CVV 188
                                    </span>
                                    <span className="block text-xs text-brand-offwhite/80 mt-1">
                                        Apoio emocional gratuito 24h
                                    </span>
                                </a>
                                <div className="p-4 rounded-2xl bg-brand-green border border-brand-gold/20">
                                    <span className="font-bold text-white text-lg block">UPA / CAPS</span>
                                    <span className="block text-xs text-brand-offwhite/80 mt-1">
                                        Após estabilização clínica, fale conosco sobre acolhimento.
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 pt-2">
                                <button
                                    type="button"
                                    onClick={reset}
                                    className="btn-outline-dark text-sm"
                                >
                                    <FaRedo aria-hidden="true" size={13} /> Refazer triagem
                                </button>
                                <Link href="/faq?categoria=srt" className="text-sm font-semibold text-brand-gold-light hover:underline">
                                    Entender como funciona após a estabilização →
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* Resultado: Recomendação de Serviço */}
                    {step === 4 && selectedNeed && !selectedNeed.isEmergency && (
                        <div role="status" className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                                    Recomendação para o seu caso
                                </span>
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                                    {selectedNeed.serviceName}
                                </h3>
                                <p className="text-brand-offwhite/85 text-sm sm:text-base mt-2 leading-relaxed">
                                    <strong>Região escolhida:</strong> {selectedCity?.label} ·{" "}
                                    <strong>Perfil:</strong> {selectedProfile?.label}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3 pt-2">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-track-location="guided_triage_result"
                                    data-track-service={selectedNeed.id}
                                    className="btn-primary text-sm sm:text-base"
                                >
                                    <FaWhatsapp aria-hidden="true" size={18} />
                                    <span>Falar no WhatsApp com resumo pronto</span>
                                </a>

                                <Link
                                    href={
                                        selectedProfile?.id === "gestor"
                                            ? "/parcerias-publicas"
                                            : selectedNeed.serviceHref
                                    }
                                    className="btn-outline-dark text-sm sm:text-base"
                                >
                                    <span>
                                        {selectedProfile?.id === "gestor"
                                            ? "Ver página para Municípios e RAPS/SUAS"
                                            : `Conhecer ${selectedNeed.serviceName}`}
                                    </span>
                                    <FaArrowRight aria-hidden="true" size={14} />
                                </Link>
                            </div>

                            <div className="pt-2 border-t border-brand-gold/20 flex items-center justify-between flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={reset}
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold-light hover:underline min-h-[36px]"
                                >
                                    <FaRedo aria-hidden="true" size={12} /> Refazer triagem
                                </button>
                                <Link href="/unidades" className="text-xs font-semibold text-brand-offwhite/80 hover:text-brand-gold-light">
                                    Ver endereços e fotos das unidades →
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
