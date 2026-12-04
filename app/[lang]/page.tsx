import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { FeatureOrbit } from "@/components/sections/FeatureOrbit";
import { Journey } from "@/components/sections/Journey";
import { Community } from "@/components/sections/Community";
import { Audience } from "@/components/sections/Audience";
import { Guide } from "@/components/sections/Guide";
import { Mission } from "@/components/sections/Mission";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/seo/JsonLd";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Navbar t={t} locale={lang} />
      <main>
        <Hero t={t} />
        <Problem t={t.problem} />
        <FeatureOrbit t={t.features} mock={t.mock} />
        <Journey t={t.journey} />
        <Community t={t.community} />
        <Audience t={t.audience} />
        <Guide t={t.guide} getRise={t.getRise} />
        <Faq t={t.faq} />
        <Mission t={t.mission} />
        <FinalCta t={t.cta} getRise={t.getRise} />
      </main>
      <Footer t={t} />
      <JsonLd t={t} locale={lang} />
    </>
  );
}
