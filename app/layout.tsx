import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wintech Elevators | Lift care, made simple",
  description:
    "Elevator installation, maintenance, and safety support for buildings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
