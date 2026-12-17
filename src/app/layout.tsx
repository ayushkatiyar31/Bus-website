import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RajBus | Good journeys start here",
    template: "%s | RajBus",
  },
  description: "Book your next bus journey with RajBus. Compare trusted rides, choose your seats, and travel with ease.",
  applicationName: "RajBus",
  openGraph: {
    title: "RajBus | Good journeys start here",
    description: "Find your next bus journey with RajBus. Trusted rides and easy booking.",
    siteName: "RajBus",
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
