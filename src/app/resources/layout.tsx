import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tax Resources",
  description:
    "Browse Nigerian tax legislation, federal guidance, state revenue portals, and clear answers to common tax questions.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
