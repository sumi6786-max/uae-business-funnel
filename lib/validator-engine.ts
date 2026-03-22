// Rules-based idea validation / scoring engine
// Designed with clean interfaces so a future AI/API swap is a drop-in replacement.

import type { ValidatorInputs, ValidatorResults } from "./funnel-store";

// ── Industry demand scores (UAE market) ────────────────────────────────────

const industryDemand: Record<string, number> = {
  technology: 85,
  ecommerce: 80,
  consulting: 75,
  "food-beverage": 70,
  media: 72,
  tourism: 78,
  healthcare: 82,
  education: 74,
  "real-estate": 68,
  logistics: 76,
  "general-trading": 65,
  construction: 60,
  manufacturing: 58,
  other: 65,
};

// ── Competition levels by industry in UAE ──────────────────────────────────

const industryCompetition: Record<string, "Low" | "Medium" | "High"> = {
  technology: "High",
  ecommerce: "High",
  consulting: "Medium",
  "food-beverage": "High",
  media: "Medium",
  tourism: "Medium",
  healthcare: "Medium",
  education: "Low",
  "real-estate": "High",
  logistics: "Medium",
  "general-trading": "High",
  construction: "Medium",
  manufacturing: "Low",
  other: "Medium",
};

// ── Budget adequacy by industry ───────────────────────────────────────────

const budgetScores: Record<string, Record<string, number>> = {
  "under-20k":  { technology: 40, ecommerce: 50, consulting: 70, "food-beverage": 20, media: 55, tourism: 40, healthcare: 15, education: 45, "real-estate": 25, logistics: 30, "general-trading": 35, construction: 20, manufacturing: 15, other: 45 },
  "20k-50k":    { technology: 65, ecommerce: 70, consulting: 85, "food-beverage": 45, media: 70, tourism: 60, healthcare: 35, education: 65, "real-estate": 45, logistics: 55, "general-trading": 55, construction: 40, manufacturing: 30, other: 60 },
  "50k-100k":   { technology: 80, ecommerce: 85, consulting: 90, "food-beverage": 70, media: 85, tourism: 80, healthcare: 60, education: 80, "real-estate": 65, logistics: 75, "general-trading": 75, construction: 65, manufacturing: 55, other: 75 },
  "100k-200k":  { technology: 90, ecommerce: 90, consulting: 95, "food-beverage": 85, media: 90, tourism: 90, healthcare: 80, education: 90, "real-estate": 80, logistics: 85, "general-trading": 85, construction: 80, manufacturing: 75, other: 85 },
  "200k-plus":  { technology: 95, ecommerce: 95, consulting: 95, "food-beverage": 95, media: 95, tourism: 95, healthcare: 95, education: 95, "real-estate": 95, logistics: 95, "general-trading": 95, construction: 95, manufacturing: 90, other: 95 },
};

// ── Launch complexity ─────────────────────────────────────────────────────

const launchComplexityMap: Record<string, "Low" | "Medium" | "High"> = {
  technology: "Low",
  ecommerce: "Low",
  consulting: "Low",
  "food-beverage": "High",
  media: "Medium",
  tourism: "Medium",
  healthcare: "High",
  education: "Medium",
  "real-estate": "Medium",
  logistics: "High",
  "general-trading": "Medium",
  construction: "High",
  manufacturing: "High",
  other: "Medium",
};

// ── Familiarity weights ───────────────────────────────────────────────────

const familiarityBonus: Record<string, number> = {
  expert: 15,
  experienced: 10,
  moderate: 5,
  beginner: 0,
  none: -5,
};

// ── Keyword analysis ─────────────────────────────────────────────────────

const positiveKeywords = [
  "unique", "first", "innovative", "niche", "premium", "subscription",
  "recurring", "scalable", "digital", "platform", "app", "saas",
  "marketplace", "ai", "automation", "sustainable", "organic", "luxury",
  "b2b", "enterprise", "government", "expo", "smart city",
];

const riskKeywords = [
  "cheap", "basic", "simple", "small", "local only", "no experience",
  "hobby", "part time", "not sure", "maybe", "try",
];

function analyzeKeywords(text: string): { positiveCount: number; riskCount: number } {
  const lower = text.toLowerCase();
  let positiveCount = 0;
  let riskCount = 0;

  for (const kw of positiveKeywords) {
    if (lower.includes(kw)) positiveCount++;
  }
  for (const kw of riskKeywords) {
    if (lower.includes(kw)) riskCount++;
  }

  return { positiveCount, riskCount };
}

// ── Main validation function ──────────────────────────────────────────────

export function validateIdea(inputs: ValidatorInputs): ValidatorResults {
  const industry = inputs.industry || "other";
  const budget = inputs.budgetRange || "under-20k";
  const familiarity = inputs.uaeMarketFamiliarity || "none";

  // Demand score
  const baseDemand = industryDemand[industry] || 65;
  const { positiveCount, riskCount } = analyzeKeywords(
    `${inputs.businessIdea} ${inputs.targetCustomer}`
  );
  const demandScore = Math.min(100, Math.max(0, baseDemand + positiveCount * 3 - riskCount * 4 + (familiarityBonus[familiarity] || 0)));

  // Competition
  const competitionLevel = industryCompetition[industry] || "Medium";

  // Launch complexity
  const launchComplexity = launchComplexityMap[industry] || "Medium";

  // Budget alignment
  const budgetScore = budgetScores[budget]?.[industry] || 50;

  // Overall score
  const overallScore = Math.round(
    demandScore * 0.35 +
    budgetScore * 0.25 +
    (competitionLevel === "Low" ? 80 : competitionLevel === "Medium" ? 60 : 40) * 0.2 +
    (launchComplexity === "Low" ? 80 : launchComplexity === "Medium" ? 60 : 40) * 0.2
  );

  // Market readiness summary
  let marketReadiness: string;
  if (overallScore >= 75) {
    marketReadiness = "Strong market fit — the UAE market shows high demand for this type of business, and your budget aligns well with the expected setup costs.";
  } else if (overallScore >= 55) {
    marketReadiness = "Moderate market fit — there is reasonable demand, but you may need to refine your positioning or consider a phased launch approach.";
  } else {
    marketReadiness = "Challenging market entry — consider adjusting your business model, increasing your budget, or exploring a niche within this industry.";
  }

  // Strengths
  const strengths: string[] = [];
  if (demandScore >= 70) strengths.push("Strong market demand in the UAE for this industry");
  if (budgetScore >= 70) strengths.push("Budget is well aligned with setup requirements");
  if (competitionLevel === "Low") strengths.push("Lower competition gives you a first-mover advantage");
  if (launchComplexity === "Low") strengths.push("Relatively simple launch process with fewer regulatory hurdles");
  if (familiarity === "expert" || familiarity === "experienced") strengths.push("Your UAE market experience is a strong asset");
  if (positiveCount >= 2) strengths.push("Business concept includes trending / high-value elements");
  if (strengths.length === 0) strengths.push("The UAE remains one of the most business-friendly markets globally");

  // Risks
  const risks: string[] = [];
  if (competitionLevel === "High") risks.push("High competition — differentiation will be critical");
  if (budgetScore < 50) risks.push("Budget may be tight for a fully compliant setup in this industry");
  if (launchComplexity === "High") risks.push("Complex licensing and regulatory requirements to navigate");
  if (familiarity === "none" || familiarity === "beginner") risks.push("Limited UAE market knowledge — consider local advisory support");
  if (riskCount >= 2) risks.push("Business description suggests areas that may need more strategic clarity");
  if (risks.length === 0) risks.push("Standard competitive risks apply — plan for differentiation");

  // Recommended next step
  let recommendedNextStep: string;
  if (overallScore >= 75) {
    recommendedNextStep = "Book a free consultation to finalize your setup roadmap and begin the registration process.";
  } else if (overallScore >= 55) {
    recommendedNextStep = "Connect with our consultants to refine your business plan and optimize your setup strategy.";
  } else {
    recommendedNextStep = "Schedule a strategy call to explore alternative approaches and find the right market entry point.";
  }

  return {
    demandScore,
    competitionLevel,
    launchComplexity,
    marketReadiness,
    strengths,
    risks,
    recommendedNextStep,
    overallScore,
  };
}
