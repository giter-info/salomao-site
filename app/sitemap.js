import { ACTIVE_UNITS } from "@/app/config/units.config";
import { SITE_URL } from "@/app/config/seo.config";

const STATIC_ROUTES = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/residencial-terapeutico", priority: 0.9, changeFrequency: "monthly" },
    { path: "/residencia-inclusiva", priority: 0.9, changeFrequency: "monthly" },
    { path: "/unidades", priority: 0.9, changeFrequency: "weekly" },
    { path: "/parcerias-publicas", priority: 0.85, changeFrequency: "monthly" },
    { path: "/contato", priority: 0.85, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/sobre", priority: 0.75, changeFrequency: "monthly" },
    { path: "/apresentacao", priority: 0.7, changeFrequency: "monthly" },
    { path: "/apresentacao-ri", priority: 0.7, changeFrequency: "monthly" },
    { path: "/residencial-terapeutico/doencas", priority: 0.7, changeFrequency: "monthly" },
    { path: "/residencial-terapeutico/materiais", priority: 0.65, changeFrequency: "monthly" },
    { path: "/marketing-salomao", priority: 0.5, changeFrequency: "monthly" },
    { path: "/privacidade", priority: 0.4, changeFrequency: "yearly" },
];

export default function sitemap() {
    const lastModified = new Date();

    const unitRoutes = ACTIVE_UNITS.map((unit) => ({
        path: unit.structurePath,
        priority: 0.65,
        changeFrequency: "monthly",
    }));

    return [...STATIC_ROUTES, ...unitRoutes].map(({ path, priority, changeFrequency }) => ({
        url: `${SITE_URL}${path === "/" ? "" : path}`,
        lastModified,
        changeFrequency,
        priority,
    }));
}
