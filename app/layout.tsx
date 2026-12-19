import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
import { ThemeScript } from "@/components/theme-toggle";
import "./globals.css";

// One variable face for everything readable; optical size keeps headings crisp.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: {
    default: `${site.name}.`,
    template: `%s · ${site.name}`,
  },
  description: site.statement,
  authors: [{ name: site.name }],
  openGraph: {
    title: site.name,
    description: site.statement,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="page">
          <SiteHeader />
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
