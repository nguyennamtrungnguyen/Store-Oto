import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { tireShopSchema } from "@/lib/seo";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuickContactBar } from "@/components/contact/QuickContactBar";
import { FloatingContact } from "@/components/contact/FloatingContact";
import { JsonLd } from "@/components/seo/JsonLd";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-be-vietnam",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} – Vá lốp lưu động QL14, Cuôr Đăng`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/",
    title: `${siteConfig.name} – Vá lốp lưu động QL14, Cuôr Đăng`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage.src,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} – Vá lốp lưu động QL14, Cuôr Đăng`,
    description: siteConfig.description,
    images: [siteConfig.ogImage.src],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.language} className={`${beVietnamPro.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={tireShopSchema()} />
        <Providers>
          <Header />
          <main id="noi-dung" className="flex-1">
            {children}
          </main>
          <Footer />
          <QuickContactBar />
          <FloatingContact />
        </Providers>
      </body>
    </html>
  );
}
