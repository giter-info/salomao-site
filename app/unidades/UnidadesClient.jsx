"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import UnitCard from "@/app/components/shared/UnitCard";
import EmergencyNotice from "@/app/components/shared/EmergencyNotice";
import { ACTIVE_UNITS, UPCOMING_UNITS, getActiveCities } from "@/app/config/units.config";

const SERVICE_FILTERS = [
    { id: "ALL", label: "Todas as modalidades" },
    { id: "SRT", label: "Residencial Terapêutico (SRT)" },
    { id: "SRI", label: "Residência Inclusiva (SRI)" },
];

export default function UnidadesClient() {
    const searchParams = useSearchParams();
    const cities = useMemo(() => getActiveCities(), []);

    const paramKey = searchParams.toString();
    const paramServiceRaw = (searchParams.get("servico") || "ALL").toUpperCase();
    const paramService = ["SRT", "SRI"].includes(paramServiceRaw) ? paramServiceRaw : "ALL";
    const paramCityRaw = (searchParams.get("cidade") || "").toLowerCase();
    const paramCity = cities.some((c) => c.citySlug === paramCityRaw) ? paramCityRaw : "ALL";

    const [override, setOverride] = useState(null);
    const activeOverride = override && override.key === paramKey ? override : null;
    const serviceFilter = activeOverride ? activeOverride.service : paramService;
    const cityFilter = activeOverride ? activeOverride.city : paramCity;

    const setServiceFilter = (nextService) =>
        setOverride({ key: paramKey, service: nextService, city: cityFilter });
    const setCityFilter = (nextCity) =>
        setOverride({ key: paramKey, service: serviceFilter, city: nextCity });
    const clearFilters = () => setOverride({ key: paramKey, service: "ALL", city: "ALL" });

    const filteredActive = useMemo(() => {
        return ACTIVE_UNITS.filter((unit) => {
            const matchService = serviceFilter === "ALL" || unit.serviceType === serviceFilter;
            const matchCity = cityFilter === "ALL" || unit.citySlug === cityFilter;
            return matchService && matchCity;
        });
    }, [serviceFilter, cityFilter]);

    const filteredUpcoming = useMemo(() => {
        return UPCOMING_UNITS.filter((unit) => {
            const matchService = serviceFilter === "ALL" || unit.serviceType === serviceFilter;
            const matchCity = cityFilter === "ALL" || unit.citySlug === cityFilter;
            return matchService && matchCity;
        });
    }, [serviceFilter, cityFilter]);

    const hasFilters = serviceFilter !== "ALL" || cityFilter !== "ALL";

    return (
        <section className="bg-brand-offwhite dark:bg-brand-green-dark py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-6xl space-y-12">
                    {/* Barra de Filtros */}
                    <div className="rounded-3xl bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/25 p-5 sm:p-6 space-y-4 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-2">
                                <span className="block text-xs font-bold uppercase tracking-wider text-brand-gold-text dark:text-brand-gold-light">
                                    Filtrar por Modalidade
                                </span>
                                <div className="flex flex-wrap gap-2" role="group" aria-label="Filtro por modalidade">
                                    {SERVICE_FILTERS.map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            aria-pressed={serviceFilter === opt.id}
                                            onClick={() => setServiceFilter(opt.id)}
                                            className={`px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                                serviceFilter === opt.id
                                                    ? "bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green"
                                                    : "bg-brand-offwhite dark:bg-brand-green-dark text-brand-ink/80 dark:text-brand-offwhite/85 border border-brand-divider dark:border-brand-gold/25 hover:border-brand-green"
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <span className="block text-xs font-bold uppercase tracking-wider text-brand-gold-text dark:text-brand-gold-light">
                                    Filtrar por Cidade Ativa
                                </span>
                                <div className="flex flex-wrap gap-2" role="group" aria-label="Filtro por cidade">
                                    <button
                                        type="button"
                                        aria-pressed={cityFilter === "ALL"}
                                        onClick={() => setCityFilter("ALL")}
                                        className={`px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                            cityFilter === "ALL"
                                                ? "bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green"
                                                : "bg-brand-offwhite dark:bg-brand-green-dark text-brand-ink/80 dark:text-brand-offwhite/85 border border-brand-divider dark:border-brand-gold/25 hover:border-brand-green"
                                        }`}
                                    >
                                        Todas
                                    </button>
                                    {cities.map((c) => (
                                        <button
                                            key={c.citySlug}
                                            type="button"
                                            aria-pressed={cityFilter === c.citySlug}
                                            onClick={() => setCityFilter(c.citySlug)}
                                            className={`px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                                cityFilter === c.citySlug
                                                    ? "bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green"
                                                    : "bg-brand-offwhite dark:bg-brand-green-dark text-brand-ink/80 dark:text-brand-offwhite/85 border border-brand-divider dark:border-brand-gold/25 hover:border-brand-green"
                                            }`}
                                        >
                                            {c.city}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {hasFilters && (
                            <div className="pt-3 border-t border-brand-divider dark:border-brand-gold/20 flex items-center justify-between text-xs">
                                <span className="text-brand-ink/75 dark:text-brand-offwhite/80">
                                    Exibindo <strong>{filteredActive.length}</strong> unidade(s) ativa(s)
                                </span>
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="inline-flex items-center gap-1.5 font-bold text-brand-green dark:text-brand-gold-light hover:underline"
                                >
                                    <FaTimes aria-hidden="true" size={11} /> Limpar filtros
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Grid Unidades Ativas */}
                    <div>
                        <div className="mb-8">
                            <h2 className="font-serif text-3xl font-bold text-brand-green dark:text-brand-offwhite">
                                Unidades Ativas (Atendimento 24h)
                            </h2>
                            <p className="text-sm sm:text-base text-brand-ink/75 dark:text-brand-offwhite/80 mt-1">
                                Todas as unidades abaixo estão em pleno funcionamento com equipe multidisciplinar.
                            </p>
                        </div>

                        {filteredActive.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {filteredActive.map((unit) => (
                                    <UnitCard key={unit.slug} unit={unit} />
                                ))}
                            </div>
                        ) : (
                            <div className="surface-card p-10 text-center space-y-4">
                                <p className="text-brand-ink/80 dark:text-brand-offwhite/85">
                                    Ainda não temos uma unidade ativa exatamente com esta combinação de filtros. Confira nossa lista de expansão abaixo ou limpe os filtros.
                                </p>
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="btn-primary text-sm"
                                >
                                    Ver todas as unidades ativas
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Seção Unidades em Expansão (Em Breve) */}
                    <div id="expansao" className="pt-8 border-t border-brand-divider dark:border-brand-gold/25 scroll-mt-24">
                        <div className="mb-8">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                <FaMapMarkerAlt aria-hidden="true" /> Expansão da Rede Salomão
                            </span>
                            <h2 className="font-serif text-3xl font-bold text-brand-green dark:text-brand-offwhite mt-2">
                                Unidades em Reforma e Fase de Adequação (Em Breve)
                            </h2>
                            <p className="text-sm sm:text-base text-brand-ink/75 dark:text-brand-offwhite/80 mt-1 max-w-3xl">
                                Estamos ampliando nossa presença em Santa Catarina. As unidades abaixo encontram-se em reforma ou fase final de adequação para vistoria técnica.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {(filteredUpcoming.length > 0 ? filteredUpcoming : UPCOMING_UNITS).map((unit) => (
                                <UnitCard key={unit.slug} unit={unit} showRegulatory={false} />
                            ))}
                        </div>
                    </div>

                    <EmergencyNotice />
                </div>
            </section>
    );
}
