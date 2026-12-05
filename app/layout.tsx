import type { Metadata } from "next";
// 1. Import the fonts
import { Lato, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CF_ANALYTICS_TOKEN, DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL, isProductionHost } from "./lib/site";

// 2. Configure Lato (Body Font)
import { FIT_SCREEN } from './_site/fit';
const lato = Lato({
  subsets: ["latin", "latin-ext"], // latin-ext is crucial for Slovak characters (ľ, š, č, ť, ž, ý, á, í, é)
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

// 3. Configure Playfair Display (Heading Font)
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"], // 600 or 700 will look great next to your logo
  variable: "--font-playfair",
  display: "swap",
});

// With FIT_SCREEN the zoom also follows the window's height (height / 760), so a low, wide window is enlarged less.
// Sets --zm-zoom (window width / 1440, between 1 and 1920 / 1440) and its inverse --zm-unzoom, before the first paint and on resize.
const ZOOM_SCRIPT = "(function(){var d=document.documentElement;function s(){var w=d.clientWidth||window.innerWidth;var q=w/1440;" + (FIT_SCREEN ? "q=Math.min(q,window.innerHeight/760);" : "") + "var z=Math.min(Math.max(q,1),1920/1440);d.style.setProperty('--zm-zoom',String(z));d.style.setProperty('--zm-unzoom',String(1/z))}s();window.addEventListener('resize',s)})()";

// Titles, descriptions and link previews (each page adds its own title and address). Search engines are let in only on
// ziegermill.sk; on the test addresses every page says "noindex".
export async function generateMetadata(): Promise<Metadata> {
  const live = await isProductionHost();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    openGraph: { type: "website", siteName: SITE_NAME, locale: "sk_SK" },
    twitter: { card: "summary_large_image" },
    robots: live ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // visitor statistics: on ziegermill.sk only, and only once the token is set (app/lib/site.ts)
  const analytics = CF_ANALYTICS_TOKEN && (await isProductionHost());
  return (
    // 4. Inject the CSS variables into the HTML tag
    <html lang="sk" suppressHydrationWarning className={`${lato.variable} ${playfair.variable}`}>
      {/* 5. Set Lato as the default font for the whole body */}
      <body className="font-sans antialiased bg-[#FAF8F5] text-gray-900">
        {/* the public pages' scale on screens wider than the 1440 px design (see .zm-page in globals.css) */}
        <Script id="zm-zoom" strategy="beforeInteractive">{ZOOM_SCRIPT}</Script>
        {children}
        {analytics && (
          <Script id="cf-analytics" src="https://static.cloudflareinsights.com/beacon.min.js" strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })} />
        )}
      </body>
    </html>
  );
}