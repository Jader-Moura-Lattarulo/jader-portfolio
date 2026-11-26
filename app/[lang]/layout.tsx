import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Source_Serif_4 } from "next/font/google";
import { hasLocale, locales, SITE_URL, ui } from "@/lib/content";
import "../globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0e1a2b",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = ui[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: t.metaTitle,
    description: t.metaDesc,
    alternates: {
      canonical: `/${lang}/`,
      languages: { "pt-BR": "/pt/", en: "/en/", "x-default": "/pt/" },
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "profile",
      url: `/${lang}/`,
      title: t.metaTitle,
      description: t.metaDesc,
      siteName: "Jader Moura",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: t.metaTitle }],
    },
    twitter: { card: "summary_large_image", images: ["/img/og.jpg"] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={`${display.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
