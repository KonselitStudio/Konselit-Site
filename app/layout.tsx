import type { Metadata } from "next";
import { siteUrl } from "@/lib/assets";
import "./globals.css";

export const metadata: Metadata = {
  title: "Konselit Studio | Mobil Uygulama Stüdyosu",
  description:
    "Konselit Studio; VI Base, V Base, FF Base, MCMods ve Fliparrow gibi mobil uygulamaları geliştiren bağımsız bir stüdyodur. Mühendisler için Revit ve BIM araçları da üretir.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName: "Konselit Studio",
    title: "Konselit Studio | Mobil Uygulama Stüdyosu",
    description: "Oyuncular için mobil uygulamalar, mühendisler için BIM araçları.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Konselit Studio" }],
    locale: "tr_TR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Konselit Studio | Mobil Uygulama Stüdyosu",
    description: "Oyuncular için mobil uygulamalar, mühendisler için BIM araçları.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var key = "konselit-theme";
                  var stored = window.localStorage.getItem(key);
                  var theme = stored === "light" || stored === "dark"
                    ? stored
                    : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
                  document.documentElement.dataset.theme = theme;
                } catch (_) {
                  document.documentElement.dataset.theme = "dark";
                }
              })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
