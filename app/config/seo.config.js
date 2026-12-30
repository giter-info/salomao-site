import { SITE_CONFIG } from "@/app/config/site.config";

export const SITE_URL = SITE_CONFIG.url;
export const SITE_NAME = SITE_CONFIG.name;
export const SITE_LOGO = `${SITE_URL}/rede-salomao-new-dark-logo.png`;
export const SITE_WHATSAPP = SITE_CONFIG.phoneIntl;

export const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "MedicalOrganization"],
    name: SITE_NAME,
    url: SITE_URL,
    logo: SITE_LOGO,
    slogan: SITE_CONFIG.slogan,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_WHATSAPP,
    areaServed: {
        "@type": "State",
        name: "Santa Catarina",
        addressCountry: "BR",
    },
    sameAs: SITE_CONFIG.socials.map((s) => s.href),
    contactPoint: [
        {
            "@type": "ContactPoint",
            telephone: SITE_WHATSAPP,
            email: SITE_CONFIG.email,
            contactType: "customer service",
            areaServed: "BR",
            availableLanguage: ["Portuguese"],
        },
    ],
};

export function localBusinessSchema(unit, pagePath = "/unidades") {
    return {
        "@context": "https://schema.org",
        "@type": unit.serviceType === "SRT" ? ["LocalBusiness", "MedicalBusiness"] : "LocalBusiness",
        "@id": `${SITE_URL}${pagePath}#${unit.slug}`,
        name: `Rede Salomão — ${unit.name}`,
        description: unit.summary,
        url: `${SITE_URL}${unit.structurePath || pagePath}`,
        telephone: SITE_WHATSAPP,
        email: unit.email,
        image: SITE_LOGO,
        openingHours: "Mo-Su 00:00-23:59",
        parentOrganization: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        address: {
            "@type": "PostalAddress",
            streetAddress: `${unit.street} - ${unit.neighborhood}`,
            addressLocality: unit.city,
            addressRegion: unit.state || "SC",
            postalCode: unit.zipCode,
            addressCountry: "BR",
        },
        ...(unit.regulatory?.cnpj ? { taxID: unit.regulatory.cnpj } : {}),
    };
}

export function breadcrumbSchema(items) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.label,
            item: item.href ? `${SITE_URL}${item.href}` : undefined,
        })),
    };
}

export function faqPageSchema(items) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: Array.isArray(item.answer) ? item.answer.join(" ") : item.answer,
            },
        })),
    };
}
