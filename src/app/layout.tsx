import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Raj Bus | Good journeys start here",
    template: "%s | Raj Bus",
  },
  description: "Book your next bus journey with Raj Bus. Compare trusted rides, choose your seats, and travel with ease.",
  applicationName: "Raj Bus",
  openGraph: {
    title: "Raj Bus | Good journeys start here",
    description: "Find your next bus journey with Raj Bus. Trusted rides and easy booking.",
    siteName: "Raj Bus",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
