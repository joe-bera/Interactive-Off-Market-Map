import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";

export const metadata: Metadata = {
  title: "Apex Off-Market Vault | Exclusive Commercial Properties",
  description: "Secure, interactive map dashboard for off-market commercial real estate opportunities in Southern California",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-gray-900">
        {children}
      </body>
    </html>
  );
}
