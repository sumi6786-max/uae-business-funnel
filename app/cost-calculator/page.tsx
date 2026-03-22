"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Calculator, CheckCircle2, AlertTriangle, Clock, DollarSign, Building, ChevronDown } from "lucide-react";
import { useFunnel } from "@/lib/funnel-store";
import type { CalculatorInputs } from "@/lib/funnel-store";
import { calculateCosts } from "@/lib/calculator-engine";
import { businessActivities, officeOptions } from "@/lib/calculator-data";
import { trackEvent } from "@/lib/analytics";

const initialInputs: CalculatorInputs = {
  businessActivity: "",
  setupType: "",
  numberOfVisas: 1,
  officeRequirement: "",
  bankAccountSupport: false,
  vatComplianceSupport: false,
  websiteBrandingSupport: false,
};

const TOTAL_STEPS = 4;

export default function CostCalculatorPage() {
  const router = useRouter();
  const funnel = useFunnel();
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState<CalculatorInputs>(initialInputs);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    funnel.setCurrentStep(1);
    trackEvent("calculator_started");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateField = <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = () => {
    switch (step) {
      case 0: return inputs.businessActivity !== "";
      case 1: return inputs.setupType !== "";
      case 2: return inputs.numberOfVisas >= 0 && inputs.officeRequirement !== "";
      case 3: return true;
      default: return false;
    }
  };

  const handleCalculate = () => {
    const results = calculateCosts(inputs);
    funnel.setCalculatorInputs(inputs);
    funnel.setCalculatorResults(results);
    setShowResults(true);
    trackEvent("calculator_completed", {
      setupType: inputs.setupType,
      activity: inputs.businessActivity,
      estimatedMin: results.estimatedCostMin,
    });
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
    } else {
      handleCalculate();
    }
  };

  const formatCurrency = (amount: number) =>
    `AED ${amount.toLocaleString("en-US")}`;

  if (showResults && funnel.calculatorResults) {
    const results = funnel.calculatorResults;
    return (
      <div style={{ padding: "2rem 0 3rem" }}>
        <div className="container-default" style={{ maxWidth: "48rem" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Results Header */}
            <div style={{
              textAlign: "center",
              marginBottom: "2.5rem",
            }}>
              <div style={{
                width: "64px", height: "64px", borderRadius: "50%",
                background: "linear-gradient(135deg, #1FA3A8, #4FC3C7)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 1rem",
              }}>
                <CheckCircle2 size={32} color="white" />
              </div>
              <h1 style={{ fontFamily: "'Poppins'", fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#0B3C6D" }}>
                Your Estimated Costs
              </h1>
              <p style={{ color: "#6B7280", marginTop: "0.5rem" }}>
                Based on your selections, here&apos;s what to expect.
              </p>
            </div>

            {/* Total Cost Card */}
            <div style={{
              background: "linear-gradient(135deg, #0B3C6D, #1FA3A8)",
              borderRadius: "20px",
              padding: "2rem",
              color: "white",
              marginBottom: "1.5rem",
              textAlign: "center",
            }}>
              <p style={{ fontSize: "0.9rem", opacity: 0.8, marginBottom: "0.5rem" }}>Estimated Total Investment</p>
              <p style={{ fontFamily: "'Poppins'", fontSize: "clamp(1.8rem, 5vw, 2.8rem)", fontWeight: 800 }}>
                {formatCurrency(results.estimatedCostMin)} — {formatCurrency(results.estimatedCostMax)}
              </p>
            </div>

            {/* Info Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ background: "#F5F7FA", borderRadius: "14px", padding: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <Building size={18} color="#1FA3A8" />
                  <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#6B7280" }}>Recommended Path</span>
                </div>
                <p style={{ fontWeight: 600, color: "#0B3C6D", fontSize: "0.95rem" }}>{results.recommendedPath}</p>
              </div>
              <div style={{ background: "#F5F7FA", borderRadius: "14px", padding: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <Clock size={18} color="#1FA3A8" />
                  <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#6B7280" }}>Timeline</span>
                </div>
                <p style={{ fontWeight: 600, color: "#0B3C6D", fontSize: "0.95rem" }}>{results.timeline}</p>
              </div>
            </div>

            {/* Breakdown */}
            <div style={{ background: "white", borderRadius: "16px", border: "1px solid rgba(31,163,168,0.1)", padding: "1.5rem", marginBottom: "1.5rem" }}>
              <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#0B3C6D", marginBottom: "1rem", fontSize: "1.1rem" }}>
                <DollarSign size={18} style={{ display: "inline", verticalAlign: "middle", marginRight: "0.5rem" }} />
                Cost Breakdown
              </h3>
              {results.breakdown.map((item, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", padding: "0.7rem 0",
                  borderBottom: i < results.breakdown.length - 1 ? "1px solid #F3F4F6" : "none",
                }}>
                  <span style={{ color: "#4B5563" }}>{item.label}</span>
                  <span style={{ fontWeight: 600, color: "#0B3C6D" }}>{formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>

            {/* Inclusions */}
            <div style={{ background: "white", borderRadius: "16px", border: "1px solid rgba(31,163,168,0.1)", padding: "1.5rem", marginBottom: "1.5rem" }}>
              <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#0B3C6D", marginBottom: "1rem", fontSize: "1.1rem" }}>
                What&apos;s Included
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.5rem" }}>
                {results.inclusions.map((inc, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <CheckCircle2 size={16} color="#1FA3A8" />
                    <span style={{ color: "#4B5563", fontSize: "0.9rem" }}>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost Factors */}
            {results.costFactors.length > 0 && (
              <div style={{ background: "#EBF0F8", borderRadius: "14px", padding: "1.25rem", marginBottom: "2rem", border: "1px solid rgba(46,111,167,0.12)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <AlertTriangle size={18} color="#2E6FA7" />
                  <span style={{ fontWeight: 600, color: "#1E3A5F", fontSize: "0.95rem" }}>Important Considerations</span>
                </div>
                {results.costFactors.map((factor, i) => (
                  <p key={i} style={{ color: "#3B5578", fontSize: "0.9rem", marginBottom: "0.25rem" }}>• {factor}</p>
                ))}
              </div>
            )}

            {/* Disclaimer */}
            <p style={{ fontSize: "0.8rem", color: "#9CA3AF", textAlign: "center", marginBottom: "2rem" }}>
              These estimates are indicative and based on standard government and service fees as of 2024.
              Actual costs may vary depending on specific free zone or authority requirements.
              Please consult with our team for an exact quotation.
            </p>

            {/* CTA */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
              <button
                onClick={() => { setShowResults(false); setStep(0); }}
                style={{
                  display: "flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.8rem 1.5rem", borderRadius: "12px",
                  background: "#F5F7FA", color: "#4B5563", fontWeight: 600,
                  border: "1px solid #E5E7EB", cursor: "pointer",
                }}
              >
                <ArrowLeft size={18} /> Recalculate
              </button>
              <button
                onClick={() => router.push("/idea-validator")}
                style={{
                  display: "flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.8rem 1.5rem", borderRadius: "12px",
                  background: "linear-gradient(135deg, #1FA3A8, #0B3C6D)", color: "white",
                  fontWeight: 700, border: "none", cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(31,163,168,0.3)",
                }}
              >
                Validate Your Business Idea <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container-default" style={{ maxWidth: "40rem" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: "56px", height: "56px", borderRadius: "14px",
            background: "linear-gradient(135deg, #1FA3A8, #4FC3C7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 1rem",
          }}>
            <Calculator size={28} color="white" />
          </div>
          <h1 style={{ fontFamily: "'Poppins'", fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 800, color: "#0B3C6D" }}>
            Cost Calculator
          </h1>
          <p style={{ color: "#6B7280", marginTop: "0.25rem" }}>
            Step {step + 1} of {TOTAL_STEPS}
          </p>
        </div>

        {/* Step Progress */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} style={{
              flex: 1, height: "4px", borderRadius: "2px",
              background: i <= step ? "linear-gradient(90deg, #1FA3A8, #4FC3C7)" : "#E5E7EB",
              transition: "background 0.3s ease",
            }} />
          ))}
        </div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                  What type of business are you starting?
                </h2>
                <p style={{ color: "#6B7280", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                  Select the activity that best describes your business.
                </p>
                <div style={{ display: "grid", gap: "0.5rem" }}>
                  {businessActivities.map((activity) => (
                    <button
                      key={activity.value}
                      onClick={() => updateField("businessActivity", activity.value)}
                      style={{
                        display: "block",
                        width: "100%",
                        padding: "0.9rem 1.25rem",
                        borderRadius: "12px",
                        border: inputs.businessActivity === activity.value
                          ? "2px solid #1FA3A8"
                          : "1px solid #E5E7EB",
                        background: inputs.businessActivity === activity.value
                          ? "rgba(31,163,168,0.05)"
                          : "white",
                        color: "#1F2937",
                        fontSize: "0.95rem",
                        fontWeight: inputs.businessActivity === activity.value ? 600 : 400,
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {activity.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                  Free Zone or Mainland?
                </h2>
                <p style={{ color: "#6B7280", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                  Choose your preferred setup type, or let us recommend one.
                </p>
                <div style={{ display: "grid", gap: "0.75rem" }}>
                  {([
                    { value: "freezone", label: "Free Zone", desc: "100% ownership, tax benefits, faster setup. Best for international trade and services." },
                    { value: "mainland", label: "Mainland", desc: "Full access to UAE market, no restrictions on trade. Best for local clients and government contracts." },
                    { value: "not-sure", label: "Not Sure — Help Me Decide", desc: "We'll recommend the best option based on your business activity and goals." },
                  ] as const).map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateField("setupType", opt.value)}
                      style={{
                        display: "block",
                        width: "100%",
                        padding: "1.25rem",
                        borderRadius: "14px",
                        border: inputs.setupType === opt.value
                          ? "2px solid #1FA3A8"
                          : "1px solid #E5E7EB",
                        background: inputs.setupType === opt.value
                          ? "rgba(31,163,168,0.05)"
                          : "white",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <span style={{ fontWeight: 700, color: "#0B3C6D", fontSize: "1.05rem", display: "block", marginBottom: "0.25rem" }}>
                        {opt.label}
                      </span>
                      <span style={{ color: "#6B7280", fontSize: "0.9rem" }}>{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                  Visas & Office Space
                </h2>
                <p style={{ color: "#6B7280", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                  Tell us about your team size and workspace needs.
                </p>

                {/* Number of visas */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
                    Number of Visas (including yours)
                  </label>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <button
                      onClick={() => updateField("numberOfVisas", Math.max(0, inputs.numberOfVisas - 1))}
                      style={{
                        width: "44px", height: "44px", borderRadius: "10px",
                        border: "1px solid #E5E7EB", background: "white",
                        fontSize: "1.2rem", cursor: "pointer", fontWeight: 700, color: "#0B3C6D",
                      }}
                    >−</button>
                    <span style={{ fontFamily: "'Poppins'", fontSize: "1.5rem", fontWeight: 700, color: "#0B3C6D", minWidth: "2rem", textAlign: "center" }}>
                      {inputs.numberOfVisas}
                    </span>
                    <button
                      onClick={() => updateField("numberOfVisas", inputs.numberOfVisas + 1)}
                      style={{
                        width: "44px", height: "44px", borderRadius: "10px",
                        border: "1px solid #E5E7EB", background: "white",
                        fontSize: "1.2rem", cursor: "pointer", fontWeight: 700, color: "#0B3C6D",
                      }}
                    >+</button>
                  </div>
                </div>

                {/* Office requirement */}
                <div>
                  <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
                    Office Requirement
                  </label>
                  <div style={{ display: "grid", gap: "0.5rem" }}>
                    {officeOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => updateField("officeRequirement", opt.value)}
                        style={{
                          display: "block",
                          width: "100%",
                          padding: "0.85rem 1.25rem",
                          borderRadius: "12px",
                          border: inputs.officeRequirement === opt.value
                            ? "2px solid #1FA3A8"
                            : "1px solid #E5E7EB",
                          background: inputs.officeRequirement === opt.value
                            ? "rgba(31,163,168,0.05)"
                            : "white",
                          color: "#1F2937",
                          fontSize: "0.95rem",
                          fontWeight: inputs.officeRequirement === opt.value ? 600 : 400,
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                  Additional Services
                </h2>
                <p style={{ color: "#6B7280", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                  Select any additional services you&apos;d like included.
                </p>
                <div style={{ display: "grid", gap: "0.75rem" }}>
                  {([
                    { key: "bankAccountSupport" as const, label: "Bank Account Setup", desc: "Corporate bank account opening assistance" },
                    { key: "vatComplianceSupport" as const, label: "VAT & Compliance", desc: "VAT registration, filing, and compliance support" },
                    { key: "websiteBrandingSupport" as const, label: "Website & Branding", desc: "Professional website and brand identity package" },
                  ]).map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => updateField(opt.key, !inputs[opt.key])}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        width: "100%",
                        padding: "1.25rem",
                        borderRadius: "14px",
                        border: inputs[opt.key]
                          ? "2px solid #1FA3A8"
                          : "1px solid #E5E7EB",
                        background: inputs[opt.key]
                          ? "rgba(31,163,168,0.05)"
                          : "white",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div style={{
                        width: "24px", height: "24px", borderRadius: "6px",
                        border: inputs[opt.key] ? "none" : "2px solid #D1D5DB",
                        background: inputs[opt.key] ? "#1FA3A8" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        {inputs[opt.key] && <CheckCircle2 size={16} color="white" />}
                      </div>
                      <div>
                        <span style={{ fontWeight: 600, color: "#0B3C6D", display: "block", fontSize: "1rem" }}>{opt.label}</span>
                        <span style={{ color: "#6B7280", fontSize: "0.85rem" }}>{opt.desc}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", gap: "1rem" }}>
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
              padding: "0.8rem 1.5rem", borderRadius: "12px",
              background: "#F5F7FA", color: step === 0 ? "#D1D5DB" : "#4B5563",
              fontWeight: 600, border: "1px solid #E5E7EB",
              cursor: step === 0 ? "not-allowed" : "pointer",
            }}
          >
            <ArrowLeft size={18} /> Back
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
              padding: "0.8rem 1.5rem", borderRadius: "12px",
              background: canProceed() ? "linear-gradient(135deg, #1FA3A8, #0B3C6D)" : "#E5E7EB",
              color: canProceed() ? "white" : "#9CA3AF",
              fontWeight: 700, border: "none",
              cursor: canProceed() ? "pointer" : "not-allowed",
              boxShadow: canProceed() ? "0 4px 15px rgba(31,163,168,0.3)" : "none",
            }}
          >
            {step === TOTAL_STEPS - 1 ? "Calculate Costs" : "Continue"} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
