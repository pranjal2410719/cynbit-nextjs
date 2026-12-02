import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import { CookieBanner, FloatingTools, Footer } from "@/components/Footer";
import { ToastProvider } from "@/components/ui";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#006067",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Cynbit Technologies | AI Automation & Software Solutions Jaipur",
    template: "%s | Cynbit Technologies",
  },
  description:
    "Cynbit Technologies architects the digital future with autonomous AI agents, custom software development, scalable business platforms and BitElevate remote engineering internships. Based in Jaipur, Rajasthan.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Cynbit Technologies | Architecting the future with AI automation",
    description:
      "AI automation, custom software, cloud infrastructure and the BitElevate remote engineering internship. Engineered for optimism.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${manrope.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body>
        <ToastProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <CookieBanner />
            <FloatingTools />
            <ServiceWorkerRegistrar />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
