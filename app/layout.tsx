/* filepath: c:\Users\affan\OneDrive\Desktop\frontendP\my-project\app\layout.tsx */
import type { Metadata } from "next";
import localFont from "next/font/local";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

export const metadata: Metadata = {
  title: "U.S. Army Recruitment - Enlist Today",
  description: "Join the elite. Explore career paths in Infantry, Cyber Command, Aviation, and Special Forces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}