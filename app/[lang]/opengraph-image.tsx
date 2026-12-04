import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

export const alt = "RISE Social Nexus";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Social card shown when the page is shared (WhatsApp, Facebook, X, LinkedIn...). */
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "en");
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/logo.png"))).toString("base64")}`;
  const tagline = lang === "fr" ? "Réseau social · Messagerie chiffrée · Rise Coins · RISE Professional" : "Social network · Encrypted messaging · Rise Coins · RISE Professional";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0a1a4a", color: "#fff", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute", right: -160, bottom: -420, width: 900, height: 900, borderRadius: 450,
            background: "radial-gradient(circle at 50% 30%, #bfdbfe 0%, #3b82f6 45%, #2563eb 70%)",
          }}
        />
        <div style={{ position: "absolute", right: -260, bottom: -520, width: 1100, height: 1100, borderRadius: 550, border: "3px dashed rgba(255,255,255,0.35)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <img src={logo} width={88} height={88} style={{ borderRadius: 20 }} alt="" />
            <div style={{ fontSize: 36, fontWeight: 700 }}>RISE Social Nexus</div>
          </div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{t.hero.title}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#c3cde6" }}>{tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
