import type { Metadata } from "next";
import { SITE_URL, defaultSocialImage } from "@/lib/seo";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/myComponents/themeProvider/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/myComponents/navigation/Navbar";
import Footer from "@/myComponents/footer/Footer";
import NextTopLoader from "nextjs-toploader";
import AwayTabTitle from "@/myComponents/common/AwayTabTitle";
import SeasonLaunchDialog from "@/myComponents/common/SeasonLaunchDialog";
import TrialClassMessage from "@/myComponents/common/TrialClassMessage";
import { Analytics } from "@vercel/analytics/next"

const fontAnton = localFont({
  src: [
    { path: "../public/assets/fonts/anton-latin-ext.woff2" },
    { path: "../public/assets/fonts/anton-latin.woff2" },
  ],
  variable: "--anton",
  weight: "400",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial"],
});

const fontRoboto = localFont({
  src: [
    { path: "../public/assets/fonts/roboto-condensed-latin-ext.woff2" },
    { path: "../public/assets/fonts/roboto-condensed-latin.woff2" },
  ],
  variable: "--roboto-condensed",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hoodmood | Szkoła tańca i akrobatyki",
    template: "%s | Hoodmood",
  },
  description:
    "Hoodmood to szkoła tańca i akrobatyki w Koszalinie, Polanowie, Białym Borze i Szczecinku. Zajęcia dla dzieci, młodzieży i dorosłych.",
  openGraph: {
    type: "website",
    images: [defaultSocialImage],
    locale: "pl_PL",
    siteName: "Hoodmood",
    title: "Hoodmood | Szkoła tańca i akrobatyki",
    description:
      "Szkoła tańca i akrobatyki w Koszalinie, Polanowie, Białym Borze i Szczecinku.",
  },
  twitter: {
    card: "summary_large_image",
    images: [defaultSocialImage],
    title: "Hoodmood | Szkoła tańca i akrobatyki",
    description:
      "Szkoła tańca i akrobatyki w Koszalinie, Polanowie, Białym Borze i Szczecinku.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${fontAnton.variable} ${fontRoboto.variable} relative min-h-svh w-full bg-transparent`}
      >
        <AwayTabTitle />
        <SeasonLaunchDialog />
        <div className="fixed inset-0 -z-40 min-h-dvh overflow-hidden">
          <div className="absolute inset-0 bg-[url('/assets/images/background/static-bg.webp')] dark:bg-[url('/assets/images/background/static-bg-dark.webp')] bg-cover bg-center bg-no-repeat " />

          <div className="absolute inset-0 bg-white/50 dark:bg-black/80" />
        </div>
        <NextTopLoader
          color="#ac4967"
          height={3}
          easing="ease"
          initialPosition={0.08}
          crawlSpeed={200}
          crawl={true}
          speed={200}
          showSpinner={false}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <TooltipProvider>
            <Navbar />
            <TrialClassMessage />
            {children}
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
