import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Idea Validator Dubai | InfiGrowth",
  description:
    "Validate your business idea for the UAE market. AI-powered scoring of demand, competition, and launch complexity. Free tool by InfiGrowth Consulting.",
  openGraph: {
    title: "Business Idea Validator Dubai | InfiGrowth",
    description:
      "Score your business idea against UAE market demand, competition, and complexity. Free validation tool — no registration required.",
    type: "website",
    locale: "en_AE",
  },
};

export default function IdeaValidatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
