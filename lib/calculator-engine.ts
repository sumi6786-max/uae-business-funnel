// Cost estimation engine for UAE business setup
import type { CalculatorInputs, CalculatorResults } from "./funnel-store";
import {
  baseCosts,
  activityAdjustments,
  visaCostPerPerson,
  officeCosts,
  addOnCosts,
  setupTimelines,
  recommendedFreezones,
} from "./calculator-data";

export function calculateCosts(inputs: CalculatorInputs): CalculatorResults {
  const setupType = inputs.setupType || "not-sure";

  // 1. Base license cost
  const base = baseCosts[setupType] || baseCosts["not-sure"];

  // 2. Activity adjustment
  const activity = activityAdjustments[inputs.businessActivity] || activityAdjustments["other"];
  const adjustedBase = {
    min: Math.round(base.min * activity.multiplier),
    max: Math.round(base.max * activity.multiplier),
  };

  // 3. Visa costs
  const visaCost = (visaCostPerPerson[setupType] || 4000) * inputs.numberOfVisas;

  // 4. Office costs
  const office = officeCosts[inputs.officeRequirement] || officeCosts["none"];

  // 5. Add-ons
  let addOnMin = 0;
  let addOnMax = 0;
  const inclusions: string[] = [
    "Trade License",
    "Initial Approval",
    "Company Registration",
  ];
  const breakdown: { label: string; amount: number }[] = [];
  const costFactors: string[] = [];

  breakdown.push({ label: "Trade License & Registration", amount: adjustedBase.min });

  if (inputs.numberOfVisas > 0) {
    breakdown.push({ label: `${inputs.numberOfVisas} Visa(s)`, amount: visaCost });
    inclusions.push(`${inputs.numberOfVisas} Employment/Investor Visa(s)`);
  }

  if (inputs.officeRequirement !== "none") {
    breakdown.push({
      label: "Office Space (Annual)",
      amount: office.min,
    });
    inclusions.push("Office Space Setup");
  }

  if (inputs.bankAccountSupport) {
    addOnMin += addOnCosts.bankAccount.min;
    addOnMax += addOnCosts.bankAccount.max;
    breakdown.push({ label: addOnCosts.bankAccount.label, amount: addOnCosts.bankAccount.min });
    inclusions.push("Corporate Bank Account Setup");
  }

  if (inputs.vatComplianceSupport) {
    addOnMin += addOnCosts.vatCompliance.min;
    addOnMax += addOnCosts.vatCompliance.max;
    breakdown.push({ label: addOnCosts.vatCompliance.label, amount: addOnCosts.vatCompliance.min });
    inclusions.push("VAT Registration & Filing Support");
  }

  if (inputs.websiteBrandingSupport) {
    addOnMin += addOnCosts.websiteBranding.min;
    addOnMax += addOnCosts.websiteBranding.max;
    breakdown.push({ label: addOnCosts.websiteBranding.label, amount: addOnCosts.websiteBranding.min });
    inclusions.push("Professional Website & Branding");
  }

  // Activity-specific notes
  if (activity.note) {
    costFactors.push(activity.note);
  }

  if (inputs.numberOfVisas > 3) {
    costFactors.push("Higher visa quota may require a larger office space");
  }

  if (setupType === "mainland") {
    costFactors.push("Mainland setup requires a local service agent or sponsor");
    inclusions.push("Local Service Agent Arrangement");
  }

  // Recommended path
  let recommendedPath = "";
  if (setupType === "freezone") {
    const zones = recommendedFreezones[inputs.businessActivity] || recommendedFreezones["other"];
    recommendedPath = `Free Zone Setup — consider ${zones.slice(0, 2).join(" or ")}`;
  } else if (setupType === "mainland") {
    recommendedPath = "Mainland Setup — Dubai DET (Department of Economy and Tourism)";
  } else {
    // Not sure — recommend based on activity
    const zones = recommendedFreezones[inputs.businessActivity] || recommendedFreezones["other"];
    if (["general-trading", "food-beverage", "construction", "real-estate"].includes(inputs.businessActivity)) {
      recommendedPath = `We recommend Mainland for your activity, but ${zones[0]} Free Zone is also viable`;
    } else {
      recommendedPath = `We recommend ${zones[0]} Free Zone for your activity`;
    }
  }

  const estimatedCostMin = adjustedBase.min + visaCost + office.min + addOnMin;
  const estimatedCostMax = adjustedBase.max + visaCost + office.max + addOnMax;

  return {
    estimatedCostMin,
    estimatedCostMax,
    recommendedPath,
    timeline: setupTimelines[setupType] || setupTimelines["not-sure"],
    breakdown,
    inclusions,
    costFactors,
  };
}
