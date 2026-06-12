import type { Metadata } from "next";
import "./globals.css";
import { SiteEffects } from "@/components/site/site-effects";
import ReferralBanner from "@/components/ReferralBanner";

export const metadata: Metadata = {
  title: "Expecto | Premium Travel, Expecto Away",
  description: "A cinematic premium travel agency experience for flights, curated tours, luxury stays, visas, and corporate journeys.",
  openGraph: {
    title: "Expecto | Premium Travel",
    description: "Your dream, Expecto away.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <SiteEffects />
        {children}
              <ReferralBanner />
      </body>
    </html>
  );
}
