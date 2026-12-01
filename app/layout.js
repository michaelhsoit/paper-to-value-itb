import Link from "next/link";
import ScrollEffects from "@/components/ScrollEffects";
import "./globals.css";

export const metadata = {
  title: { default: "Paper to Value ITB", template: "%s · Paper to Value ITB" },
  description:
    "12 of 13 ITB Jatinangor students throw their used paper away. A Group 3 sustainability campaign to give campus paper a second life.",
};

export const viewport = { themeColor: "#f5f1e8" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..800;1,9..144,400..800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect x='6' y='3' width='20' height='26' rx='3' fill='%233f8f3a'/><path d='M11 11h10M11 16h10M11 21h6' stroke='white' stroke-width='2.4' stroke-linecap='round'/></svg>" />
      </head>
      <body>
        <div id="progress" aria-hidden="true" />
        <header className="nav">
          <div className="wrap nav-inner">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true" />
              Paper<span>to</span>Value
            </Link>
            <nav aria-label="Main">
              <Link href="/#story">Story</Link>
              <Link href="/#data">Data</Link>
              <Link href="/#solution">Solution</Link>
              <Link href="/journal">Journal</Link>
              <Link href="/#pledge" className="nav-cta">Pledge</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="wrap">
            <p className="footer-big">Don&apos;t bin it. <em>Box it.</em></p>
            <p>
              This website is part of a course project for WI1103 Introduction to Principles of
              Sustainability, Institut Teknologi Bandung, Semester 1 2026/2027, by Group 3. Data
              comes from our own student surveys and fieldwork at IPST ITB Jatinangor.
            </p>
            <p className="footer-tags">@itb1920 · @sbmitbofficial · #PaperToValueITB</p>
          </div>
        </footer>
        <ScrollEffects />
      </body>
    </html>
  );
}
