// Lead submission handler — webhook-ready structure
// Currently stores to localStorage; architecture allows easy CRM/Sheets/API swap

import type { LeadInfo, FunnelState } from "./funnel-store";
import { trackEvent } from "./analytics";

export interface LeadSubmissionPayload {
  lead: LeadInfo;
  calculatorResults: FunnelState["calculatorResults"];
  validatorResults: FunnelState["validatorResults"];
  submittedAt: string;
  source: string;
}

export async function submitLead(
  lead: LeadInfo,
  funnelState: Pick<FunnelState, "calculatorResults" | "validatorResults">
): Promise<{ success: boolean; message: string }> {
  const payload: LeadSubmissionPayload = {
    lead,
    calculatorResults: funnelState.calculatorResults,
    validatorResults: funnelState.validatorResults,
    submittedAt: new Date().toISOString(),
    source: "uae-business-funnel",
  };

  try {
    // Store locally as backup
    const existing = JSON.parse(localStorage.getItem("uae-funnel-leads") || "[]");
    existing.push(payload);
    localStorage.setItem("uae-funnel-leads", JSON.stringify(existing));

    // TODO: Replace with actual webhook/CRM endpoint
    // Example:
    // const response = await fetch("https://hooks.zapier.com/...", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // });
    // if (!response.ok) throw new Error("Submission failed");

    if (process.env.NODE_ENV === "development") {
      console.log("[Lead Submission]", payload);
    }

    trackEvent("lead_submitted", {
      industry: funnelState.validatorResults?.competitionLevel,
      overallScore: funnelState.validatorResults?.overallScore,
    });

    return {
      success: true,
      message: "Your information has been submitted successfully! Our team will contact you within 24 hours.",
    };
  } catch (error) {
    console.error("Lead submission error:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again or contact us directly on WhatsApp.",
    };
  }
}
