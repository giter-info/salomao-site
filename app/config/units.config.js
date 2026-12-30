import { SITE_CONFIG } from "@/app/config/site.config";

// Placeholder genérico aprovado para unidades sem fotos definitivas
import emBreveImg from "@/app/images/units/em-breve.webp";

// SRT Blumenau (12 fotos)
import rtBnu1 from "@/app/images/rt/estrutura/rtbnu/1.webp";
import rtBnu2 from "@/app/images/rt/estrutura/rtbnu/2.webp";
import rtBnu3 from "@/app/images/rt/estrutura/rtbnu/3.webp";
import rtBnu4 from "@/app/images/rt/estrutura/rtbnu/4.webp";
import rtBnu5 from "@/app/images/rt/estrutura/rtbnu/5.webp";
import rtBnu6 from "@/app/images/rt/estrutura/rtbnu/6.webp";
import rtBnu7 from "@/app/images/rt/estrutura/rtbnu/7.webp";
import rtBnu8 from "@/app/images/rt/estrutura/rtbnu/8.webp";
import rtBnu9 from "@/app/images/rt/estrutura/rtbnu/9.webp";
import rtBnu10 from "@/app/images/rt/estrutura/rtbnu/10.webp";
import rtBnu11 from "@/app/images/rt/estrutura/rtbnu/11.webp";
import rtBnu12 from "@/app/images/rt/estrutura/rtbnu/12.webp";

// SRT Chapecó (capa + 5 fotos retocadas)
import rtChapeCapa from "@/app/images/rt/estrutura/rtchape/rtchapecapa.webp";
import rtChape1 from "@/app/images/rt/estrutura/rtchape/1.webp";
import rtChape2 from "@/app/images/rt/estrutura/rtchape/2.webp";
import rtChape3 from "@/app/images/rt/estrutura/rtchape/3.webp";
import rtChape4 from "@/app/images/rt/estrutura/rtchape/4.webp";
import rtChape5 from "@/app/images/rt/estrutura/rtchape/5.webp";

// SRT Joinville (9 fotos)
import rtJvl1 from "@/app/images/rt/estrutura/rtjoinville/1.webp";
import rtJvl2 from "@/app/images/rt/estrutura/rtjoinville/2.webp";
import rtJvl3 from "@/app/images/rt/estrutura/rtjoinville/3.webp";
import rtJvl4 from "@/app/images/rt/estrutura/rtjoinville/4.webp";
import rtJvl5 from "@/app/images/rt/estrutura/rtjoinville/5.webp";
import rtJvl6 from "@/app/images/rt/estrutura/rtjoinville/6.webp";
import rtJvl7 from "@/app/images/rt/estrutura/rtjoinville/7.webp";
import rtJvl8 from "@/app/images/rt/estrutura/rtjoinville/8.webp";
import rtJvl9 from "@/app/images/rt/estrutura/rtjoinville/9.webp";

// SRI Blumenau (capa + 20 fotos)
import riBnuCapa from "@/app/images/ri/estrutura/unidadeblumenau.webp";
import riBnu1 from "@/app/images/ri/estrutura/1.webp";
import riBnu2 from "@/app/images/ri/estrutura/2.webp";
import riBnu3 from "@/app/images/ri/estrutura/3.webp";
import riBnu4 from "@/app/images/ri/estrutura/4.webp";
import riBnu5 from "@/app/images/ri/estrutura/5.webp";
import riBnu6 from "@/app/images/ri/estrutura/6.webp";
import riBnu7 from "@/app/images/ri/estrutura/7.webp";
import riBnu8 from "@/app/images/ri/estrutura/8.webp";
import riBnu9 from "@/app/images/ri/estrutura/9.webp";
import riBnu10 from "@/app/images/ri/estrutura/10.webp";
import riBnu11 from "@/app/images/ri/estrutura/11.webp";
import riBnu12 from "@/app/images/ri/estrutura/12.webp";
import riBnu13 from "@/app/images/ri/estrutura/13.webp";
import riBnu14 from "@/app/images/ri/estrutura/14.webp";
import riBnu15 from "@/app/images/ri/estrutura/15.webp";
import riBnu16 from "@/app/images/ri/estrutura/16.webp";
import riBnu17 from "@/app/images/ri/estrutura/17.webp";
import riBnu18 from "@/app/images/ri/estrutura/18.webp";
import riBnu19 from "@/app/images/ri/estrutura/19.webp";
import riBnu20 from "@/app/images/ri/estrutura/20.webp";

export const PLACEHOLDER_UNIT_IMAGE = emBreveImg;

/**
 * Fonte Única de Verdade (SSOT) das Unidades Ativas da Rede Salomão.
 * Todos os endereços, bairros, CEPs, links do Google Maps, galerias e JSON-LD
 * derivam exclusivamente deste arquivo.
 */
export const ACTIVE_UNITS = [
    {
        id: "blumenau",
        slug: "srt-blumenau",
        status: "active",
        serviceType: "SRT",
        serviceLabel: "Residencial Terapêutico (SRT)",
        shortLabel: "SRT",
        name: "SRT — Unidade Blumenau",
        city: "Blumenau",
        citySlug: "blumenau",
        state: "SC",
        neighborhood: "Itoupavazinha",
        street: "Rua Doutor Pedro Zimmermann, 2391",
        zipCode: "89066-001",
        fullAddress: "Rua Doutor Pedro Zimmermann, 2391 — Bairro Itoupavazinha, Blumenau/SC — CEP 89066-001",
        hours: "Funcionamento 24 horas",
        phone: SITE_CONFIG.phoneDisplay,
        phoneRaw: SITE_CONFIG.phoneRaw,
        email: SITE_CONFIG.email,
        googleMapsUrl:
            "https://www.google.com/maps/search/?api=1&query=Rua+Doutor+Pedro+Zimmermann,+2391+-+Itoupavazinha,+Blumenau+-+SC,+89066-001",
        structurePath: "/residencial-terapeutico/estrutura/blumenau",
        servicePath: "/residencial-terapeutico",
        summary:
            "Moradia assistida 24h em Blumenau voltada ao acolhimento, reabilitação psicossocial e autonomia de pessoas com transtornos mentais.",
        whatsMsg: "Olá! Gostaria de informações sobre o Residencial Terapêutico (SRT) — Unidade Blumenau.",
        coverImage: rtBnu1,
        coverAlt: "Fachada e ambiente externo do Residencial Terapêutico — Unidade Blumenau",
        hasFullGallery: true,
        gallery: [
            { src: rtBnu1, alt: "Residencial Terapêutico Blumenau — área externa e acesso principal" },
            { src: rtBnu2, alt: "Residencial Terapêutico Blumenau — espaço de convivência" },
            { src: rtBnu3, alt: "Residencial Terapêutico Blumenau — área interna iluminada" },
            { src: rtBnu4, alt: "Residencial Terapêutico Blumenau — sala comunitária dos moradores" },
            { src: rtBnu5, alt: "Residencial Terapêutico Blumenau — dormitório acolhedor" },
            { src: rtBnu6, alt: "Residencial Terapêutico Blumenau — refeitório e cozinha" },
            { src: rtBnu7, alt: "Residencial Terapêutico Blumenau — espaço para oficinas terapêuticas" },
            { src: rtBnu8, alt: "Residencial Terapêutico Blumenau — área de descanso" },
            { src: rtBnu9, alt: "Residencial Terapêutico Blumenau — jardim e área de lazer" },
            { src: rtBnu10, alt: "Residencial Terapêutico Blumenau — circulação interna acessível" },
            { src: rtBnu11, alt: "Residencial Terapêutico Blumenau — ambiente adaptado de cuidados" },
            { src: rtBnu12, alt: "Residencial Terapêutico Blumenau — vista geral da casa" },
        ],
        regulatory: null,
    },
    {
        id: "chapeco",
        slug: "srt-chapeco",
        status: "active",
        serviceType: "SRT",
        serviceLabel: "Residencial Terapêutico (SRT)",
        shortLabel: "SRT",
        name: "SRT — Unidade Chapecó",
        city: "Chapecó",
        citySlug: "chapeco",
        state: "SC",
        neighborhood: "Centro",
        street: "Rua Ponoe Scheffer, 114",
        zipCode: "89812-160",
        fullAddress: "Rua Ponoe Scheffer, 114 — Bairro Centro, Chapecó/SC — CEP 89812-160",
        hours: "Funcionamento 24 horas",
        phone: SITE_CONFIG.phoneDisplay,
        phoneRaw: SITE_CONFIG.phoneRaw,
        email: SITE_CONFIG.email,
        googleMapsUrl:
            "https://www.google.com/maps/search/?api=1&query=Rua+Ponoe+Scheffer,+114+-+Centro,+Chapec%C3%B3+-+SC,+89812-160",
        structurePath: "/residencial-terapeutico/estrutura/chapeco",
        servicePath: "/residencial-terapeutico",
        summary:
            "Unidade de Residencial Terapêutico no Oeste catarinense com suporte multidisciplinar 24h e integração com a rede RAPS.",
        whatsMsg: "Olá! Gostaria de informações sobre o Residencial Terapêutico (SRT) — Unidade Chapecó.",
        coverImage: rtChapeCapa,
        coverAlt: "Fachada do Residencial Terapêutico — Unidade Chapecó",
        hasFullGallery: true,
        gallery: [
            { src: rtChapeCapa, alt: "Residencial Terapêutico Chapecó — fachada principal" },
            { src: rtChape1, alt: "Residencial Terapêutico Chapecó — sala de atividades e convivência" },
            { src: rtChape2, alt: "Residencial Terapêutico Chapecó — dormitório amplo e iluminado" },
            { src: rtChape3, alt: "Residencial Terapêutico Chapecó — dormitório com janela ampla e armários" },
            { src: rtChape4, alt: "Residencial Terapêutico Chapecó — rampa interna de acessibilidade com corrimãos duplos" },
            { src: rtChape5, alt: "Residencial Terapêutico Chapecó — banheiro adaptado com barras de apoio" },
        ],
        regulatory: null,
    },
    {
        id: "joinville",
        slug: "srt-joinville",
        status: "active",
        serviceType: "SRT",
        serviceLabel: "Residencial Terapêutico (SRT)",
        shortLabel: "SRT",
        name: "SRT — Unidade Joinville",
        city: "Joinville",
        citySlug: "joinville",
        state: "SC",
        neighborhood: "Floresta",
        street: "Rua Copacabana, 1698",
        zipCode: "89211-380",
        fullAddress: "Rua Copacabana, 1698 — Bairro Floresta, Joinville/SC — CEP 89211-380",
        hours: "Funcionamento 24 horas",
        phone: SITE_CONFIG.phoneDisplay,
        phoneRaw: SITE_CONFIG.phoneRaw,
        email: SITE_CONFIG.email,
        googleMapsUrl:
            "https://www.google.com/maps/search/?api=1&query=Rua+Copacabana,+1698+-+Floresta,+Joinville+-+SC,+89211-380",
        structurePath: "/residencial-terapeutico/estrutura/joinville",
        servicePath: "/residencial-terapeutico",
        summary:
            "Filial ativa em Joinville oferecendo moradia assistida 24h com equipe especializada em saúde mental e reabilitação psicossocial.",
        whatsMsg: "Olá! Gostaria de informações sobre o Residencial Terapêutico (SRT) — Unidade Joinville.",
        coverImage: rtJvl1,
        coverAlt: "Fachada e jardim arborizado do Residencial Terapêutico — Unidade Joinville",
        hasFullGallery: true,
        gallery: [
            { src: rtJvl1, alt: "Residencial Terapêutico Joinville — fachada frontal e jardim" },
            { src: rtJvl2, alt: "Residencial Terapêutico Joinville — acesso principal e varanda" },
            { src: rtJvl3, alt: "Residencial Terapêutico Joinville — rampa de acesso coberta com corrimãos" },
            { src: rtJvl4, alt: "Residencial Terapêutico Joinville — refeitório e espaço de arteterapia" },
            { src: rtJvl5, alt: "Residencial Terapêutico Joinville — mesa de convivência e ambiente interno" },
            { src: rtJvl6, alt: "Residencial Terapêutico Joinville — dormitório amplo com iluminação natural" },
            { src: rtJvl7, alt: "Residencial Terapêutico Joinville — dormitório organizado e arejado" },
            { src: rtJvl8, alt: "Residencial Terapêutico Joinville — espaço interno de música e convivência" },
            { src: rtJvl9, alt: "Residencial Terapêutico Joinville — área externa arborizada no Bairro Floresta" },
        ],
        regulatory: {
            razaoSocial: "Salomão Residencial Terapêutico LTDA",
            cnpj: "57.269.497/0006-70",
            cnes: "8593361",
            alvaraSanitario: "Nº 36218 (SMS — 11/06/2026)",
            cnae: "87.20-4-99 — Atividades de assistência psicossocial e à saúde",
            activeSince: "09/06/2026",
        },
    },
    {
        id: "blumenau",
        slug: "sri-blumenau",
        status: "active",
        serviceType: "SRI",
        serviceLabel: "Residência Inclusiva (SRI)",
        shortLabel: "SRI",
        name: "SRI — Unidade Blumenau",
        city: "Blumenau",
        citySlug: "blumenau",
        state: "SC",
        neighborhood: "Tribess",
        street: "Rua Guilherme Lueders, 285",
        zipCode: "89055-470",
        fullAddress: "Rua Guilherme Lueders, 285 — Bairro Tribess, Blumenau/SC — CEP 89055-470",
        hours: "Funcionamento 24 horas",
        phone: SITE_CONFIG.phoneDisplay,
        phoneRaw: SITE_CONFIG.phoneRaw,
        email: SITE_CONFIG.email,
        googleMapsUrl:
            "https://www.google.com/maps/search/?api=1&query=Rua+Guilherme+Lueders,+285+-+Tribess,+Blumenau+-+SC,+89055-470",
        structurePath: "/residencia-inclusiva/estrutura/blumenau",
        servicePath: "/residencia-inclusiva",
        summary:
            "Unidade acessível (NBR 9050) dedicada ao acolhimento humanizado, autonomia e protagonismo de jovens e adultos com deficiência (PcD).",
        whatsMsg: "Olá! Gostaria de informações sobre a Residência Inclusiva (SRI) — Unidade Blumenau.",
        coverImage: riBnuCapa,
        coverAlt: "Fachada da Residência Inclusiva — Unidade Blumenau no Bairro Tribess",
        hasFullGallery: true,
        gallery: [
            { src: riBnu1, alt: "Residência Inclusiva Blumenau — ambiente interno adaptado 1" },
            { src: riBnu2, alt: "Residência Inclusiva Blumenau — ambiente interno adaptado 2" },
            { src: riBnu3, alt: "Residência Inclusiva Blumenau — sala de convivência acessível" },
            { src: riBnu4, alt: "Residência Inclusiva Blumenau — área de lazer e integração" },
            { src: riBnu5, alt: "Residência Inclusiva Blumenau — dormitório adaptado 1" },
            { src: riBnu6, alt: "Residência Inclusiva Blumenau — dormitório adaptado 2" },
            { src: riBnu7, alt: "Residência Inclusiva Blumenau — banheiro com acessibilidade NBR 9050" },
            { src: riBnu8, alt: "Residência Inclusiva Blumenau — cozinha e espaço de refeições" },
            { src: riBnu9, alt: "Residência Inclusiva Blumenau — circulação com barras de apoio" },
            { src: riBnu10, alt: "Residência Inclusiva Blumenau — espaço de atividades diárias" },
            { src: riBnu11, alt: "Residência Inclusiva Blumenau — área externa e varanda" },
            { src: riBnu12, alt: "Residência Inclusiva Blumenau — detalhe de ambiente acolhedor" },
            { src: riBnu13, alt: "Residência Inclusiva Blumenau — espaço terapêutico e convivência" },
            { src: riBnu14, alt: "Residência Inclusiva Blumenau — área comum com iluminação natural" },
            { src: riBnu15, alt: "Residência Inclusiva Blumenau — ambiente residencial adaptado" },
            { src: riBnu16, alt: "Residência Inclusiva Blumenau — sala multiuso" },
            { src: riBnu17, alt: "Residência Inclusiva Blumenau — corredor livre de barreiras" },
            { src: riBnu18, alt: "Residência Inclusiva Blumenau — espaço de descanso" },
            { src: riBnu19, alt: "Residência Inclusiva Blumenau — área de suporte técnico" },
            { src: riBnu20, alt: "Residência Inclusiva Blumenau — vista complementar da unidade" },
        ],
        regulatory: null,
    },
];

/**
 * Unidades em expansão (em reforma ou fase final de adequação para vistoria).
 */
export const UPCOMING_UNITS = [
    {
        slug: "srt-belchior",
        status: "coming_soon",
        statusLabel: "Em reforma",
        serviceType: "SRT",
        serviceLabel: "Residencial Terapêutico (SRT)",
        shortLabel: "SRT",
        name: "SRT — Unidade Belchior",
        city: "Gaspar",
        citySlug: "gaspar",
        state: "SC",
        neighborhood: "Belchior",
        summary:
            "Unidade em reforma e modernização estrutural para oferecer um ambiente ainda mais acolhedor e seguro no Vale do Itajaí.",
        whatsMsg: "Olá! Gostaria de receber novidades sobre a reabertura da unidade SRT Belchior (Gaspar).",
        coverImage: emBreveImg,
        coverAlt: "SRT Unidade Belchior em reforma — novidades em breve",
    },
    {
        slug: "srt-xanxere",
        status: "coming_soon",
        statusLabel: "Em breve — Adequação para vistoria",
        serviceType: "SRT",
        serviceLabel: "Residencial Terapêutico (SRT)",
        shortLabel: "SRT",
        name: "SRT — Unidade Xanxerê",
        city: "Xanxerê",
        citySlug: "xanxere",
        state: "SC",
        neighborhood: "Xanxerê",
        summary:
            "Nova unidade de Residencial Terapêutico no Oeste catarinense em fase final de adequação física para vistoria e abertura.",
        whatsMsg: "Olá! Gostaria de informações sobre a previsão de abertura da unidade SRT Xanxerê.",
        coverImage: emBreveImg,
        coverAlt: "SRT Unidade Xanxerê — novidades em breve",
    },
    {
        slug: "sri-chapeco",
        status: "coming_soon",
        statusLabel: "Em breve — Adequação para vistoria",
        serviceType: "SRI",
        serviceLabel: "Residência Inclusiva (SRI)",
        shortLabel: "SRI",
        name: "SRI — Unidade Chapecó",
        city: "Chapecó",
        citySlug: "chapeco",
        state: "SC",
        neighborhood: "Chapecó",
        summary:
            "Nova Residência Inclusiva em Chapecó em fase final de adequação acessível (NBR 9050) para vistoria e início das atividades.",
        whatsMsg: "Olá! Gostaria de informações sobre a previsão de abertura da Residência Inclusiva (SRI) em Chapecó.",
        coverImage: emBreveImg,
        coverAlt: "SRI Unidade Chapecó — novidades em breve",
    },
];

export const ALL_UNITS = [...ACTIVE_UNITS, ...UPCOMING_UNITS];

export function getActiveUnitsByService(serviceType) {
    return ACTIVE_UNITS.filter((unit) => unit.serviceType === serviceType);
}

export function getUpcomingUnitsByService(serviceType) {
    return UPCOMING_UNITS.filter((unit) => unit.serviceType === serviceType);
}

export function getUnitByServiceAndId(serviceType, id) {
    return ACTIVE_UNITS.find((unit) => unit.serviceType === serviceType && unit.id === id) || null;
}

export function getActiveCities() {
    const seen = new Map();
    for (const unit of ACTIVE_UNITS) {
        if (!seen.has(unit.citySlug)) {
            seen.set(unit.citySlug, {
                city: unit.city,
                citySlug: unit.citySlug,
                state: unit.state,
                services: [unit.serviceType],
                units: [unit],
            });
        } else {
            const entry = seen.get(unit.citySlug);
            if (!entry.services.includes(unit.serviceType)) {
                entry.services.push(unit.serviceType);
            }
            entry.units.push(unit);
        }
    }
    return Array.from(seen.values());
}
