import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "gofuckbiz - Golang Developer",
  description: "Premium black and white portfolio for a Golang backend developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
