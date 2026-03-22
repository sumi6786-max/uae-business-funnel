import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your UAE Business Roadmap | InfiGrowth",
  description:
    "Get your personalized UAE business setup roadmap with cost estimates, idea validation scores, and recommended next steps. Powered by InfiGrowth Consulting.",
  openGraph: {
    title: "Your UAE Business Roadmap | InfiGrowth",
    description:
      "Combined roadmap with cost estimates, idea validation, and launch recommendations for your UAE business.",
    type: "website",
    locale: "en_AE",
  },
};

export default function ReportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
