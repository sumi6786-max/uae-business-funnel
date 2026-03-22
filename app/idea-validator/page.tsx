"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Lightbulb, TrendingUp, Users, Zap, Target, AlertTriangle, CheckCircle2, ChevronDown } from "lucide-react";
import { useFunnel } from "@/lib/funnel-store";
import type { ValidatorInputs } from "@/lib/funnel-store";
import { validateIdea } from "@/lib/validator-engine";
import { businessActivities, budgetRanges } from "@/lib/calculator-data";
import { trackEvent } from "@/lib/analytics";

const initialInputs: ValidatorInputs = {
  businessIdea: "",
  targetCustomer: "",
  budgetRange: "",
  industry: "",
  uaeMarketFamiliarity: "",
};

const TOTAL_STEPS = 3;

const familiarityOptions = [
  { value: "expert", label: "Expert", desc: "I've operated in the UAE market for years" },
  { value: "experienced", label: "Experienced", desc: "I've visited or done some business in the UAE" },
  { value: "moderate", label: "Moderate", desc: "I've researched the UAE market" },
  { value: "beginner", label: "Beginner", desc: "I know the basics but haven't been there" },
  { value: "none", label: "None", desc: "I'm completely new to the UAE market" },
];

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 70 ? "#1FA3A8" : score >= 50 ? "#2E6FA7" : "#64748B";
  const bg = score >= 70 ? "#E8F6F6" : score >= 50 ? "#EBF0F8" : "#F1F3F7";
  const label = score >= 70 ? "Strong" : score >= 50 ? "Moderate" : "Needs Work";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "0.4rem",
      padding: "0.3rem 0.8rem", borderRadius: "100px",
      background: bg, color, fontSize: "0.85rem", fontWeight: 600,
    }}>
      {label} ({score}/100)
    </span>
  );
}

function LevelBadge({ level }: { level: "Low" | "Medium" | "High" }) {
  const colors = {
    Low: { bg: "#E8F6F6", color: "#1FA3A8" },
    Medium: { bg: "#EBF0F8", color: "#2E6FA7" },
    High: { bg: "#F1F3F7", color: "#64748B" },
  };
  const c = colors[level];
  return (
    <span style={{
      display: "inline-flex", padding: "0.25rem 0.7rem", borderRadius: "100px",
      background: c.bg, color: c.color, fontSize: "0.85rem", fontWeight: 600,
    }}>
      {level}
    </span>
  );
}

export default function IdeaValidatorPage() {
  const router = useRouter();
  const funnel = useFunnel();
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState<ValidatorInputs>(initialInputs);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    funnel.setCurrentStep(2);
    trackEvent("validator_started");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateField = <K extends keyof ValidatorInputs>(key: K, value: ValidatorInputs[K]) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = () => {
    switch (step) {
      case 0: return inputs.businessIdea.trim().length >= 10 && inputs.targetCustomer.trim().length >= 3;
      case 1: return inputs.industry !== "" && inputs.budgetRange !== "";
      case 2: return inputs.uaeMarketFamiliarity !== "";
      default: return false;
    }
  };

  const handleValidate = () => {
    const results = validateIdea(inputs);
    funnel.setValidatorInputs(inputs);
    funnel.setValidatorResults(results);
    setShowResults(true);
    trackEvent("validator_completed", {
      industry: inputs.industry,
      overallScore: results.overallScore,
    });
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1) setStep(step + 1);
    else handleValidate();
  };

  if (showResults && funnel.validatorResults) {
    const results = funnel.validatorResults;
    return (
      <div style={{ padding: "2rem 0 3rem" }}>
        <div className="container-default" style={{ maxWidth: "48rem" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <div style={{
                width: "64px", height: "64px", borderRadius: "50%",
                background: results.overallScore >= 70 ? "linear-gradient(135deg, #1FA3A8, #4FC3C7)" : results.overallScore >= 50 ? "linear-gradient(135deg, #2E6FA7, #4FC3C7)" : "linear-gradient(135deg, #64748B, #94A3B8)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 1rem",
              }}>
                <Target size={32} color="white" />
              </div>
              <h1 style={{ fontFamily: "'Poppins'", fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#0B3C6D" }}>
                Validation Results
              </h1>
              <div style={{ marginTop: "0.75rem" }}>
                <ScoreBadge score={results.overallScore} />
              </div>
            </div>

            {/* Overall Score Card */}
            <div style={{
              background: "linear-gradient(135deg, #0B3C6D, #1FA3A8)",
              borderRadius: "20px", padding: "2rem", color: "white",
              marginBottom: "1.5rem", textAlign: "center",
            }}>
              <p style={{ fontSize: "0.9rem", opacity: 0.8, marginBottom: "0.5rem" }}>Overall Market Score</p>
              <p style={{ fontFamily: "'Poppins'", fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, lineHeight: 1 }}>
                {results.overallScore}<span style={{ fontSize: "1.5rem", opacity: 0.6 }}>/100</span>
              </p>
            </div>

            {/* Score Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ background: "white", borderRadius: "14px", padding: "1.25rem", border: "1px solid rgba(31,163,168,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <TrendingUp size={16} color="#1FA3A8" />
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#6B7280" }}>Demand</span>
                </div>
                <ScoreBadge score={results.demandScore} />
              </div>
              <div style={{ background: "white", borderRadius: "14px", padding: "1.25rem", border: "1px solid rgba(31,163,168,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <Users size={16} color="#1FA3A8" />
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#6B7280" }}>Competition</span>
                </div>
                <LevelBadge level={results.competitionLevel} />
              </div>
              <div style={{ background: "white", borderRadius: "14px", padding: "1.25rem", border: "1px solid rgba(31,163,168,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <Zap size={16} color="#1FA3A8" />
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#6B7280" }}>Complexity</span>
                </div>
                <LevelBadge level={results.launchComplexity} />
              </div>
            </div>

            {/* Market Readiness */}
            <div style={{
              background: results.overallScore >= 70 ? "#E8F6F6" : results.overallScore >= 50 ? "#EBF0F8" : "#F1F3F7",
              borderRadius: "14px", padding: "1.5rem", marginBottom: "1.5rem",
              border: `1px solid ${results.overallScore >= 70 ? "rgba(31,163,168,0.2)" : results.overallScore >= 50 ? "rgba(46,111,167,0.15)" : "rgba(100,116,139,0.15)"}`,
            }}>
              <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                Market Readiness
              </h3>
              <p style={{ color: "#4B5563", lineHeight: 1.7 }}>{results.marketReadiness}</p>
            </div>

            {/* Strengths & Risks */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ background: "white", borderRadius: "14px", padding: "1.5rem", border: "1px solid rgba(31,163,168,0.1)" }}>
                <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#1FA3A8", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <CheckCircle2 size={18} /> Strengths
                </h3>
                {results.strengths.map((s, i) => (
                  <p key={i} style={{ color: "#4B5563", fontSize: "0.9rem", marginBottom: "0.5rem", paddingLeft: "0.5rem", borderLeft: "2px solid rgba(31,163,168,0.3)" }}>
                    {s}
                  </p>
                ))}
              </div>
              <div style={{ background: "white", borderRadius: "14px", padding: "1.5rem", border: "1px solid rgba(31,163,168,0.1)" }}>
                <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#64748B", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <AlertTriangle size={18} /> Risks
                </h3>
                {results.risks.map((r, i) => (
                  <p key={i} style={{ color: "#4B5563", fontSize: "0.9rem", marginBottom: "0.5rem", paddingLeft: "0.5rem", borderLeft: "2px solid rgba(100,116,139,0.2)" }}>
                    {r}
                  </p>
                ))}
              </div>
            </div>

            {/* Recommended Next Step */}
            <div style={{
              background: "linear-gradient(135deg, rgba(31,163,168,0.06), rgba(11,60,109,0.04))",
              borderRadius: "14px", padding: "1.5rem", marginBottom: "2rem",
              border: "1px solid rgba(31,163,168,0.15)",
            }}>
              <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                💡 Recommended Next Step
              </h3>
              <p style={{ color: "#4B5563", lineHeight: 1.7 }}>{results.recommendedNextStep}</p>
            </div>

            {/* Disclaimer */}
            <p style={{ fontSize: "0.8rem", color: "#9CA3AF", textAlign: "center", marginBottom: "2rem" }}>
              This validation uses a rules-based scoring system. Results are indicative and should not
              be considered as professional business advice. Connect with our consultants for personalized guidance.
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
                <ArrowLeft size={18} /> Revalidate
              </button>
              <button
                onClick={() => router.push("/report")}
                style={{
                  display: "flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.8rem 1.5rem", borderRadius: "12px",
                  background: "linear-gradient(135deg, #1FA3A8, #0B3C6D)", color: "white",
                  fontWeight: 700, border: "none", cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(31,163,168,0.3)",
                }}
              >
                Get My UAE Business Roadmap <ArrowRight size={18} />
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
            background: "linear-gradient(135deg, #2E6FA7, #4FC3C7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 1rem",
          }}>
            <Lightbulb size={28} color="white" />
          </div>
          <h1 style={{ fontFamily: "'Poppins'", fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 800, color: "#0B3C6D" }}>
            Idea Validator
          </h1>
          <p style={{ color: "#6B7280", marginTop: "0.25rem" }}>Step {step + 1} of {TOTAL_STEPS}</p>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} style={{
              flex: 1, height: "4px", borderRadius: "2px",
              background: i <= step ? "linear-gradient(90deg, #2E6FA7, #4FC3C7)" : "#E5E7EB",
              transition: "background 0.3s ease",
            }} />
          ))}
        </div>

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
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "1.5rem" }}>
                  Tell us about your business idea
                </h2>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
                    Describe your business idea *
                  </label>
                  <textarea
                    value={inputs.businessIdea}
                    onChange={(e) => updateField("businessIdea", e.target.value)}
                    placeholder="e.g., A premium subscription-based meal prep service targeting busy professionals in Dubai..."
                    rows={4}
                    style={{
                      width: "100%", padding: "0.9rem 1rem", borderRadius: "12px",
                      border: "1px solid #E5E7EB", fontSize: "0.95rem",
                      resize: "vertical", fontFamily: "inherit", lineHeight: 1.6,
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
                    Who is your target customer? *
                  </label>
                  <input
                    type="text"
                    value={inputs.targetCustomer}
                    onChange={(e) => updateField("targetCustomer", e.target.value)}
                    placeholder="e.g., Expat professionals aged 25-45 living in Dubai"
                    style={{
                      width: "100%", padding: "0.9rem 1rem", borderRadius: "12px",
                      border: "1px solid #E5E7EB", fontSize: "0.95rem",
                    }}
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "1.5rem" }}>
                  Industry & Budget
                </h2>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
                    Industry *
                  </label>
                  <div style={{ display: "grid", gap: "0.4rem" }}>
                    {businessActivities.map((activity) => (
                      <button
                        key={activity.value}
                        onClick={() => updateField("industry", activity.value)}
                        style={{
                          display: "block", width: "100%", padding: "0.75rem 1rem",
                          borderRadius: "10px",
                          border: inputs.industry === activity.value ? "2px solid #2E6FA7" : "1px solid #E5E7EB",
                          background: inputs.industry === activity.value ? "rgba(46,111,167,0.05)" : "white",
                          color: "#1F2937", fontSize: "0.9rem",
                          fontWeight: inputs.industry === activity.value ? 600 : 400,
                          textAlign: "left", cursor: "pointer", transition: "all 0.2s ease",
                        }}
                      >
                        {activity.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ fontWeight: 600, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
                    Initial Budget *
                  </label>
                  <div style={{ display: "grid", gap: "0.5rem" }}>
                    {budgetRanges.map((br) => (
                      <button
                        key={br.value}
                        onClick={() => updateField("budgetRange", br.value)}
                        style={{
                          display: "block", width: "100%", padding: "0.85rem 1rem",
                          borderRadius: "10px",
                          border: inputs.budgetRange === br.value ? "2px solid #2E6FA7" : "1px solid #E5E7EB",
                          background: inputs.budgetRange === br.value ? "rgba(46,111,167,0.05)" : "white",
                          color: "#1F2937", fontSize: "0.95rem",
                          fontWeight: inputs.budgetRange === br.value ? 600 : 400,
                          textAlign: "left", cursor: "pointer", transition: "all 0.2s ease",
                        }}
                      >
                        {br.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.25rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
                  UAE Market Experience
                </h2>
                <p style={{ color: "#6B7280", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                  How familiar are you with the UAE market?
                </p>
                <div style={{ display: "grid", gap: "0.75rem" }}>
                  {familiarityOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateField("uaeMarketFamiliarity", opt.value)}
                      style={{
                        display: "block", width: "100%", padding: "1.25rem",
                        borderRadius: "14px",
                        border: inputs.uaeMarketFamiliarity === opt.value ? "2px solid #2E6FA7" : "1px solid #E5E7EB",
                        background: inputs.uaeMarketFamiliarity === opt.value ? "rgba(46,111,167,0.05)" : "white",
                        textAlign: "left", cursor: "pointer", transition: "all 0.2s ease",
                      }}
                    >
                      <span style={{ fontWeight: 700, color: "#0B3C6D", display: "block", marginBottom: "0.15rem" }}>{opt.label}</span>
                      <span style={{ color: "#6B7280", fontSize: "0.9rem" }}>{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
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
              background: canProceed() ? "linear-gradient(135deg, #2E6FA7, #0B3C6D)" : "#E5E7EB",
              color: canProceed() ? "white" : "#9CA3AF",
              fontWeight: 700, border: "none",
              cursor: canProceed() ? "pointer" : "not-allowed",
              boxShadow: canProceed() ? "0 4px 15px rgba(46,111,167,0.3)" : "none",
            }}
          >
            {step === TOTAL_STEPS - 1 ? "Validate Idea" : "Continue"} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
