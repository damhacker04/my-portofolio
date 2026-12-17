import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Motion from "@/components/Motion";
import { ThemeProvider } from "next-themes";
import { fullName } from "@/data/profile";
import { siteUrl } from "@/lib/seo";
import "./globals.css";
import "./motion.css";

const title = `${fullName} — Web Developer`;
const description = "Web developer based in Jakarta, Indonesia. Selected projects in travel, healthcare and education, with notes on the code behind them.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${fullName}` },
  description,
  openGraph: { title, description, siteName: fullName, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable}>
      <body>
        {/* Run before first paint. The page stays readable without JavaScript or storage. */}
        <script dangerouslySetInnerHTML={{ __html: `try {
          if (!sessionStorage.getItem("kar.intro") && !location.hash &&
              !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            sessionStorage.setItem("kar.intro", "seen");
            document.documentElement.dataset.intro = "";
          }
        } catch {}` }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}
          disableTransitionOnChange>
          <Motion />
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
