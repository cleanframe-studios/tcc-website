import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nigeria Tax Calculator",
  description:
    "Estimate Nigerian personal income tax, VAT, and company tax using the site's published 2026 tax assumptions.",
};

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
