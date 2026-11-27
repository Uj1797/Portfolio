import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ujjwal Sharma | Business & Project Lead, Health-Tech & Pharmaceutical Trade",
  description: "Portfolio of Ujjwal Sharma, Business & Project Lead in health-tech and pharmaceutical trade. Leads client engagements and platform rollouts for pharma companies, diagnostics networks and healthcare providers across India, Africa and Europe, backed by a full-stack and data engineering foundation.",
  keywords: ["Project Lead", "Business Lead", "Health-Tech", "Pharmaceutical Trade", "Medical Rep Operations", "Stakeholder Management", "International Markets", "Full Stack", "Data Engineering", "Portfolio"],
  authors: [{ name: "Ujjwal Sharma" }],
  openGraph: {
    title: "Ujjwal Sharma | Business & Project Lead, Health-Tech & Pharmaceutical Trade",
    description: "Helping pharma companies, diagnostics networks and healthcare providers across India, Africa and Europe bring their operations onto digital platforms",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c3f6e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
