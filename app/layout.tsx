import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { brand } from "@/data/site";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CursorRing } from "@/components/ui/CursorRing";
import { Providers } from "@/components/ui/Providers";

export const metadata: Metadata = {
  title: { default: `${brand.name} — Technology built with precision`, template: `%s — ${brand.name}` },
  description:
    "TVASTRI designs and engineers digital solutions that turn complex challenges into practical systems.",
  applicationName: brand.name,
  openGraph: {
    title: `${brand.name} — Technology built with precision`,
    description: "We design and engineer digital solutions that turn complex challenges into practical systems.",
    siteName: brand.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Providers>
        <SmoothScroll />
        <CursorRing />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        </Providers>
      </body>
    </html>
  );
}
