import type { Metadata } from "next";
import { brandLogoSrc } from "@/lib/assets";
import "./globals.css";

export const metadata: Metadata = {
  title: "Konselit Studio | Mobil Uygulama Stüdyosu",
  description:
    "Konselit Studio; VI Base, V Base, FF Base, MCMods ve Fliparrow gibi mobil uygulamaları geliştiren bağımsız bir stüdyodur. Mühendisler için Revit ve BIM araçları da üretir.",
  icons: {
    icon: brandLogoSrc,
    shortcut: brandLogoSrc,
    apple: brandLogoSrc,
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
