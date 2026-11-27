import type { Metadata } from "next";
import localFont from "next/font/local";
import { CartProvider } from "@/lib/cart-store";
import { SiteChrome } from "@/components/site-chrome";
import { AuthProvider } from "@/components/auth-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const iranianSans = localFont({
  src: [
    { path: "./fonts/IRANSansX-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IRANSansX-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IRANSansX-Medium.woff2", weight: "600", style: "normal" },
    { path: "./fonts/IRANSansX-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/IRANSansX-Bold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-iranian-sans",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "pet24 - پلتفرم جامع pet",
    template: "%s | pet24",
  },
  description: "فروشگاه آنلاین لوازم و غذای حیوانات خانگی",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "Pet24",
    title: "pet24 - پلتفرم جامع pet",
    description: "فروشگاه آنلاین لوازم و غذای حیوانات خانگی",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.svg"],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={iranianSans.variable} suppressHydrationWarning>
      <body className={`${iranianSans.className} font-sans antialiased`}>
        <ThemeProvider>
          <CartProvider>
            <AuthProvider>
              <SiteChrome>{children}</SiteChrome>
            </AuthProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
