import { Dancing_Script, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import GTagComponent from "@/app/components/layout/GTagComponent";
import JsonLd from "@/app/components/layout/JsonLd";
import SiteHeader from "@/app/components/layout/SiteHeader";
import SiteFooter from "@/app/components/layout/SiteFooter";
import WhatsAppButton from "@/app/components/layout/WhatsAppButton";
import { organizationSchema, SITE_NAME, SITE_URL } from "@/app/config/seo.config";
import { SITE_CONFIG } from "@/app/config/site.config";

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-serif",
    display: "swap",
});

const dancingScript = Dancing_Script({
    subsets: ["latin"],
    weight: ["500", "600", "700"],
    variable: "--font-script",
    display: "swap",
});

const commonTitle = "Rede Salomão | Saúde Mental, Inclusão Social e Acolhimento em SC";
const commonDescription = SITE_CONFIG.description;
const commonImage = "/capa-2.jpeg";

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: commonTitle,
        template: "%s | Rede Salomão",
    },
    description: commonDescription,
    openGraph: {
        type: "website",
        title: commonTitle,
        description: commonDescription,
        url: `${SITE_URL}/`,
        images: [
            {
                url: commonImage,
                width: 1200,
                height: 630,
                alt: "Rede Salomão — Respeitando o normal de cada um",
            },
        ],
        locale: "pt_BR",
        siteName: SITE_NAME,
    },
    twitter: {
        card: "summary_large_image",
        title: commonTitle,
        description: commonDescription,
        images: [commonImage],
    },
    authors: [{ name: SITE_NAME }],
    keywords: [
        "Rede Salomão",
        "Residencial Terapêutico",
        "Serviço Residencial Terapêutico",
        "SRT Santa Catarina",
        "Residência Inclusiva",
        "Pessoas com Deficiência",
        "PcD",
        "Saúde Mental",
        "RAPS",
        "SUAS",
        "Reabilitação Psicossocial",
        "Blumenau",
        "Chapecó",
        "Joinville",
        "Santa Catarina",
    ],
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR" suppressHydrationWarning>
            <body
                className={`${montserrat.variable} ${playfair.variable} ${dancingScript.variable} font-sans antialiased flex flex-col min-h-screen`}
            >
                <a
                    href="#conteudo"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-brand-gold focus:text-brand-green focus:px-5 focus:py-3 focus:rounded-full focus:font-bold focus:shadow-xl"
                >
                    Pular para o conteúdo principal
                </a>
                <Script id="theme-init" strategy="beforeInteractive">
                    {`(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`}
                </Script>
                <GTagComponent />
                <JsonLd data={organizationSchema} />
                <SiteHeader />
                <main id="conteudo" className="flex-grow">
                    {children}
                </main>
                <WhatsAppButton />
                <SiteFooter />
            </body>
        </html>
    );
}
