import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";

const request = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(new URL(path, "https://rise.example"), { headers });

describe("proxy", () => {
  it("sends a French browser from / to /fr", () => {
    const res = proxy(request("/", { "accept-language": "fr-FR,fr;q=0.9" }));
    expect(res?.headers.get("location")).toBe("https://rise.example/fr");
  });

  it("sends other browsers to /en", () => {
    const res = proxy(request("/", { "accept-language": "pt-BR" }));
    expect(res?.headers.get("location")).toBe("https://rise.example/en");
  });

  it("prefers the saved language over the browser's", () => {
    const res = proxy(request("/", { "accept-language": "fr-FR", cookie: "rise-lang=en" }));
    expect(res?.headers.get("location")).toBe("https://rise.example/en");
  });

  it("keeps the rest of the path", () => {
    const res = proxy(request("/privacy", { "accept-language": "fr" }));
    expect(res?.headers.get("location")).toBe("https://rise.example/fr/privacy");
  });

  it("leaves localised URLs alone", () => {
    expect(proxy(request("/fr"))).toBeUndefined();
    expect(proxy(request("/en/anything"))).toBeUndefined();
  });
});
