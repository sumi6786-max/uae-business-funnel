// Analytics event tracking — console-based now, ready for GTM/GA4 integration

type EventName =
  | "homepage_cta_click"
  | "homepage_cta_viewed"
  | "landing_page_viewed"
  | "nav_item_clicked"
  | "calculator_started"
  | "calculator_completed"
  | "validator_started"
  | "validator_completed"
  | "report_viewed"
  | "lead_submitted"
  | "whatsapp_clicked"
  | "consultation_cta_clicked"
  | "step_navigation"
  | "get_detailed_plan_clicked";

interface EventPayload {
  [key: string]: string | number | boolean | undefined;
}

export function trackEvent(event: EventName, payload?: EventPayload) {
  // Log for development
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics] ${event}`, payload || "");
  }

  // GTM integration point
  if (typeof window !== "undefined" && "dataLayer" in window) {
    (window as Record<string, unknown[]>).dataLayer.push({
      event,
      ...payload,
    });
  }
}
