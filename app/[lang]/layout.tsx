import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DM_Sans, Unbounded } from "next/font/google";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { appLinks, brand, siteUrl } from "@/lib/site";
import "../globals.css";

const display = Unbounded({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display", display: "swap" });
const text = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-text", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: siteUrl,
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    applicationName: brand.name,
    authors: [{ name: brand.name, url: appLinks.home }],
    creator: brand.name,
    publisher: brand.name,
    category: "social networking",
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", "fr-FR": "/fr", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: brand.name,
      title: t.meta.title,
      description: t.meta.description,
      url: `/${lang}`,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? ["en_US"] : ["fr_FR"],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

/** Applies the saved or system theme before paint, so there is no flash. */
const themeInit = `(function(){try{var s=localStorage.getItem('rise-theme');var d=s==='dark'||(s!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}})();`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
