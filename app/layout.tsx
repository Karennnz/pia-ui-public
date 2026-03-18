import type { Metadata } from 'next';
import Link from 'next/link';

import './globals.css';

export const metadata: Metadata = {
  title: 'PIA UI',
  description: 'Privacy maps and risk comparisons for public privacy impact assessments.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="topbar">
            <div>
              <Link href="/" className="brand">
                PIA UI
              </Link>
              <p className="brand-subtitle">Public privacy impact assessments</p>
            </div>
            <nav className="topnav">
              <Link href="/">Home</Link>
              <Link href="/privacy-map/PIA-PILOT-001">Social Media</Link>
              <Link href="/privacy-map/PIA-PILOT-005">CRS Privacy Map</Link>
              <Link href="/hidden-risk/PIA-PILOT-005">CRS Risk Comparison</Link>
              <Link href="/hidden-risk/PIA-PILOT-003">Qualtrics Comparison</Link>
              <Link href="/privacy-map/PIA-HEALTH-001">Blue Button API</Link>
              <Link href="/privacy-map/PIA-HEALTH-002">Facebook Ads</Link>
            </nav>
          </header>
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
