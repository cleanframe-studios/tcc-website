import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Tax Clinic Corner | Nigerian Tax Education",
    template: "%s | Tax Clinic Corner",
  },
  description:
    "Tax Clinic Corner makes Nigerian tax policy clearer through educational media, research, capacity building, events, and public learning.",
  keywords: "Tax Clinic Corner, TCC Educational Media, Nigeria Tax Act, tax policy education, fiscal literacy Nigeria",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-900 text-slate-100 selection:bg-blue-600 selection:text-white">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <div id="main-content" tabIndex={-1} className="grow pt-20">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}