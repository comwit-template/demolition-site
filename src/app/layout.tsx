import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import "./globals.css";
// Let Client Component SSR .suspend() queryFn execute Server Functions in the same request scope.
import "@/lib/server-action/ssr-bridge";
import { ReactGrabInit } from "@/lib/components/react-grab-init";
import { SandboxBridge } from "@/lib/components/sandbox-bridge";
import { ServiceWorkerRegister } from "@/lib/components/service-worker-register";
import { RootLayout } from "@/lib/layout";
import { JsonLd, rootMetadata, siteConfig, websiteJsonLd } from "@/lib/seo";
import { config } from "@/server/config";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

const schibsted = localFont({
  src: "./fonts/SchibstedGrotesk.woff2",
  display: "swap",
  weight: "400 900",
  variable: "--font-schibsted",
  // 쉼표, 마침표, 쌍점은 뺀다. 숫자 폭을 맞추면 이 글꼴의 문장 부호까지 넓어져 1 , 350 처럼 벌어진다.
  declarations: [{ prop: "unicode-range", value: "U+20-2B, U+2D, U+2F-39, U+40-7E, U+2013" }],
});

// 로고에만 쓴다. 한글만 담겨 있어 영문 이름은 Schibsted Grotesk 로 나온다.
const logo = localFont({
  src: "./fonts/GothicA1-ExtraBold.woff2",
  display: "swap",
  weight: "800",
  variable: "--font-logo",
  // 글자가 줄 위쪽으로 치우쳐 있어 가운데로 내린다.
  declarations: [
    { prop: "ascent-override", value: "88%" },
    { prop: "descent-override", value: "12%" },
  ],
});

// Set maximum execution time for server actions and routes (5 minutes)
export const maxDuration = 300;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = rootMetadata(config.SITE_URL);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={siteConfig.lang} className={`${pretendard.variable} ${schibsted.variable} ${logo.variable}`}>
      <body className="antialiased">
        <JsonLd data={websiteJsonLd()} />
        <RootLayout>
          {/* Global dynamic boundary: let service layouts/pages read request data without breaking the static shell. */}
          <Suspense fallback={null}>{children}</Suspense>
        </RootLayout>
        <ReactGrabInit />
        <SandboxBridge />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
