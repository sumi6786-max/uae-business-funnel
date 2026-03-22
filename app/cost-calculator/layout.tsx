import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UAE Business Setup Cost Calculator | InfiGrowth",
  description:
    "Estimate your total business setup cost in the UAE — license, visas, office space. Free zone and mainland options calculated instantly. Free tool by InfiGrowth Consulting.",
  openGraph: {
    title: "UAE Business Setup Cost Calculator | InfiGrowth",
    description:
      "Free calculator to estimate your UAE business setup costs across free zones and mainland. No registration required.",
    type: "website",
    locale: "en_AE",
  },
};

export default function CostCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
