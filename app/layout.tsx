import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted variable fonts (Fontsource packages) — no Google Fonts fetch at build time,
// which was failing on Netlify.
const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono-jb",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naveen Kumar N — Platform & DevOps Engineer",
  description:
    "Naveen Kumar N — Platform & DevOps Engineer. GitHub administration, GitHub Actions CI/CD and Infrastructure as Code, backed by 5.5+ years building enterprise software.",
  keywords: ["Platform Engineer", "DevOps", "GitHub Enterprise", "GitHub Actions", "CI/CD", "Infrastructure as Code", "Full Stack Developer", "Next.js", "NestJS", "React", "Node.js", "AI", "OCR", "PostgreSQL", "Naveen Kumar"],
  authors: [{ name: "Naveen Kumar N" }],
  openGraph: {
    title: "Naveen Kumar N — Platform & DevOps Engineer",
    description: "GitHub administration, CI/CD automation and Infrastructure as Code, backed by 5.5+ years of enterprise engineering.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0608",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${mono.variable}`}
      data-accent="crimson"
      data-copy="plain"
      suppressHydrationWarning
    >
      <head>
        {/* Apply saved accent + wording mode before first paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,a=localStorage.getItem("nk-accent"),c=localStorage.getItem("nk-copy");if(a==="crimson"||a==="emerald"||a==="gold")d.dataset.accent=a;if(c==="plain"||c==="themed")d.dataset.copy=c}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
