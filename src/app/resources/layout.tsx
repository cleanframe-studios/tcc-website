import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TCC Knowledge Centre",
  description:
    "Browse Nigeria's 2025 tax Acts, state revenue portals, and practical answers to common tax questions.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
