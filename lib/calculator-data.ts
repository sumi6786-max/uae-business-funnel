// Cost tables and configuration data — separated from logic for easy maintenance.
// All amounts in AED.

export const businessActivities = [
  { value: "general-trading", label: "General Trading" },
  { value: "consulting", label: "Consulting / Professional Services" },
  { value: "technology", label: "Technology / IT Services" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "media", label: "Media / Marketing / Advertising" },
  { value: "food-beverage", label: "Food & Beverage" },
  { value: "real-estate", label: "Real Estate / Property" },
  { value: "construction", label: "Construction / Contracting" },
  { value: "education", label: "Education / Training" },
  { value: "healthcare", label: "Healthcare / Medical" },
  { value: "logistics", label: "Logistics / Transportation" },
  { value: "tourism", label: "Tourism / Hospitality" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "other", label: "Other" },
] as const;

export const officeOptions = [
  { value: "flexi-desk", label: "Flexi Desk / Virtual Office" },
  { value: "shared-office", label: "Shared Office Space" },
  { value: "private-office", label: "Private Office" },
  { value: "warehouse", label: "Warehouse / Industrial" },
  { value: "none", label: "No Office Needed" },
] as const;

export const budgetRanges = [
  { value: "under-20k", label: "Under AED 20,000" },
  { value: "20k-50k", label: "AED 20,000 – 50,000" },
  { value: "50k-100k", label: "AED 50,000 – 100,000" },
  { value: "100k-200k", label: "AED 100,000 – 200,000" },
  { value: "200k-plus", label: "AED 200,000+" },
] as const;

// ── Base costs by setup type ────────────────────────────────────────────────

export const baseCosts: Record<string, { min: number; max: number }> = {
  freezone:  { min: 12000, max: 18000 },
  mainland:  { min: 15000, max: 25000 },
  "not-sure": { min: 12000, max: 25000 },
};

// ── Activity-based adjustments ──────────────────────────────────────────────

export const activityAdjustments: Record<string, { multiplier: number; note: string }> = {
  "general-trading":  { multiplier: 1.15, note: "Import/export licensing adds complexity" },
  consulting:         { multiplier: 1.0,  note: "Standard professional services setup" },
  technology:         { multiplier: 1.0,  note: "IT services — straightforward licensing" },
  ecommerce:          { multiplier: 1.05, note: "E-commerce may need additional permits" },
  media:              { multiplier: 1.05, note: "Media activities may require NMC approval" },
  "food-beverage":    { multiplier: 1.3,  note: "F&B requires municipality + health permits" },
  "real-estate":      { multiplier: 1.2,  note: "RERA registration and compliance required" },
  construction:       { multiplier: 1.25, note: "Classification and contractor licensing" },
  education:          { multiplier: 1.2,  note: "KHDA/MOE approvals may apply" },
  healthcare:         { multiplier: 1.35, note: "DHA/DOH licensing and facility requirements" },
  logistics:          { multiplier: 1.15, note: "RTA and customs permits may be needed" },
  tourism:            { multiplier: 1.1,  note: "DTCM license and registration" },
  manufacturing:      { multiplier: 1.3,  note: "Industrial permits and facility requirements" },
  other:              { multiplier: 1.1,  note: "General professional activity" },
};

// ── Per-visa cost ───────────────────────────────────────────────────────────

export const visaCostPerPerson: Record<string, number> = {
  freezone:   3500,
  mainland:   4500,
  "not-sure": 4000,
};

// ── Office costs (annual) ───────────────────────────────────────────────────

export const officeCosts: Record<string, { min: number; max: number }> = {
  "flexi-desk":     { min: 5000,  max: 8000 },
  "shared-office":  { min: 12000, max: 24000 },
  "private-office": { min: 25000, max: 60000 },
  warehouse:        { min: 35000, max: 80000 },
  none:             { min: 0,     max: 0 },
};

// ── Add-on services ─────────────────────────────────────────────────────────

export const addOnCosts = {
  bankAccount:       { min: 3000, max: 5000, label: "Bank Account Assistance" },
  vatCompliance:     { min: 3500, max: 7000, label: "VAT Registration & Compliance" },
  websiteBranding:   { min: 5000, max: 15000, label: "Website & Branding Package" },
} as const;

// ── Timelines ───────────────────────────────────────────────────────────────

export const setupTimelines: Record<string, string> = {
  freezone:   "5–10 business days",
  mainland:   "7–15 business days",
  "not-sure": "7–15 business days",
};

// ── Recommended freezones per activity ──────────────────────────────────────

export const recommendedFreezones: Record<string, string[]> = {
  "general-trading":  ["DMCC", "JAFZA", "DAFZA"],
  consulting:         ["DIFC", "DMCC", "Dubai Internet City"],
  technology:         ["Dubai Internet City", "Dubai Silicon Oasis", "DMCC"],
  ecommerce:          ["Dubai CommerCity", "DMCC", "IFZA"],
  media:              ["Dubai Media City", "twofour54", "DMCC"],
  "food-beverage":    ["DMCC", "JAFZA", "Dubai Industrial City"],
  "real-estate":      ["DMCC", "DIFC"],
  construction:       ["DMCC", "JAFZA"],
  education:          ["Dubai Knowledge Park", "Dubai International Academic City"],
  healthcare:         ["Dubai Healthcare City", "DMCC"],
  logistics:          ["JAFZA", "DAFZA", "Dubai South"],
  tourism:            ["DMCC", "DAFZA"],
  manufacturing:      ["Dubai Industrial City", "JAFZA", "NIA"],
  other:              ["DMCC", "IFZA", "Meydan Free Zone"],
};
