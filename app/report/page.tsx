"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, DollarSign, Target, MessageCircle, Send, Sparkles, ArrowRight } from "lucide-react";
import { useFunnel } from "@/lib/funnel-store";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/971568737667?text=Hi%2C%20I%27ve%20completed%20the%20UAE%20business%20setup%20tools%20and%20would%20like%20to%20discuss%20my%20results.";
const FREE_AUDIT_URL = "https://infigrowthconsulting.com/#free-audit";

export default function ReportPage() {
  const funnel = useFunnel();

  useEffect(() => {
    funnel.setCurrentStep(3);
    trackEvent("report_viewed");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasCalculatorResults = !!funnel.calculatorResults;
  const hasValidatorResults = !!funnel.validatorResults;
  const hasAnyResults = hasCalculatorResults || hasValidatorResults;

  const formatCurrency = (amount: number) => `AED ${amount.toLocaleString("en-US")}`;

  return (
    <div style={{ padding: "2rem 0 3rem" }}>
      <div className="container-default" style={{ maxWidth: "52rem" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "50%",
              background: "linear-gradient(135deg, #0B3C6D, #2E6FA7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1rem",
            }}>
              <FileText size={32} color="white" />
            </div>
            <h1 style={{ fontFamily: "'Poppins'", fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#0B3C6D" }}>
              Your UAE Business Roadmap
            </h1>
            <p style={{ color: "#6B7280", marginTop: "0.5rem" }}>
              {hasAnyResults
                ? "Here's a summary of your results. Get your personalized detailed plan from our consultants."
                : "Complete the Cost Calculator and Idea Validator first to get your personalized roadmap."
              }
            </p>
          </div>

          {/* Results Summary */}
          {hasAnyResults && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginBottom: "2.5rem" }}>
              {/* Calculator Results Card */}
              {hasCalculatorResults && funnel.calculatorResults && (
                <div style={{
                  background: "white", borderRadius: "16px", padding: "1.5rem",
                  border: "1px solid rgba(31,163,168,0.1)", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "10px",
                      background: "linear-gradient(135deg, #1FA3A8, #4FC3C7)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <DollarSign size={20} color="white" />
                    </div>
                    <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#0B3C6D" }}>Cost Estimate</h3>
                  </div>
                  <p style={{
                    fontFamily: "'Poppins'", fontSize: "1.4rem", fontWeight: 800,
                    color: "#1FA3A8", marginBottom: "0.75rem",
                  }}>
                    {formatCurrency(funnel.calculatorResults.estimatedCostMin)} — {formatCurrency(funnel.calculatorResults.estimatedCostMax)}
                  </p>
                  <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                    {funnel.calculatorResults.recommendedPath}
                  </p>
                  <p style={{ color: "#9CA3AF", fontSize: "0.85rem" }}>
                    Timeline: {funnel.calculatorResults.timeline}
                  </p>
                </div>
              )}

              {/* Validator Results Card */}
              {hasValidatorResults && funnel.validatorResults && (
                <div style={{
                  background: "white", borderRadius: "16px", padding: "1.5rem",
                  border: "1px solid rgba(31,163,168,0.1)", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "10px",
                      background: "linear-gradient(135deg, #2E6FA7, #4FC3C7)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Target size={20} color="white" />
                    </div>
                    <h3 style={{ fontFamily: "'Poppins'", fontWeight: 700, color: "#0B3C6D" }}>Idea Validation</h3>
                  </div>
                  <p style={{
                    fontFamily: "'Poppins'", fontSize: "1.4rem", fontWeight: 800,
                    color: funnel.validatorResults.overallScore >= 70 ? "#1FA3A8" : funnel.validatorResults.overallScore >= 50 ? "#2E6FA7" : "#64748B",
                    marginBottom: "0.75rem",
                  }}>
                    {funnel.validatorResults.overallScore}/100 — {funnel.validatorResults.overallScore >= 70 ? "Strong" : funnel.validatorResults.overallScore >= 50 ? "Moderate" : "Needs Work"}
                  </p>
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <span style={{ color: "#6B7280", fontSize: "0.85rem" }}>
                      Demand: {funnel.validatorResults.demandScore}/100
                    </span>
                    <span style={{ color: "#6B7280", fontSize: "0.85rem" }}>
                      Competition: {funnel.validatorResults.competitionLevel}
                    </span>
                  </div>
                  <p style={{ color: "#4B5563", fontSize: "0.9rem", marginTop: "0.75rem", lineHeight: 1.6 }}>
                    {funnel.validatorResults.recommendedNextStep}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* No results CTA */}
          {!hasAnyResults && (
            <div style={{
              background: "#F5F7FA", borderRadius: "16px", padding: "2.5rem",
              textAlign: "center", marginBottom: "2.5rem",
            }}>
              <Sparkles size={40} color="#1FA3A8" style={{ margin: "0 auto 1rem", display: "block" }} />
              <p style={{ color: "#4B5563", marginBottom: "1.5rem" }}>
                Complete the tools to generate your personalized UAE business roadmap.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
                <Link
                  href="/cost-calculator"
                  style={{
                    padding: "0.8rem 1.5rem", borderRadius: "12px",
                    background: "linear-gradient(135deg, #1FA3A8, #0B3C6D)", color: "white",
                    fontWeight: 700, textDecoration: "none",
                  }}
                >
                  Cost Calculator
                </Link>
                <Link
                  href="/idea-validator"
                  style={{
                    padding: "0.8rem 1.5rem", borderRadius: "12px",
                    background: "#E5E7EB", color: "#4B5563",
                    fontWeight: 600, textDecoration: "none",
                  }}
                >
                  Idea Validator
                </Link>
              </div>
            </div>
          )}

          {/* CTA Card — links to main site CRM */}
          <div style={{
            background: "white", borderRadius: "20px", padding: "2.5rem",
            border: "1px solid rgba(31,163,168,0.1)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            textAlign: "center",
          }}>
            <div style={{
              width: "56px", height: "56px", borderRadius: "50%",
              background: "linear-gradient(135deg, #1FA3A8, #0B3C6D)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1.25rem",
            }}>
              <Send size={26} color="white" />
            </div>
            <h2 style={{ fontFamily: "'Poppins'", fontSize: "1.3rem", fontWeight: 700, color: "#0B3C6D", marginBottom: "0.5rem" }}>
              Get Your Detailed Business Plan
            </h2>
            <p style={{ color: "#6B7280", fontSize: "0.95rem", maxWidth: "420px", margin: "0 auto 1.75rem", lineHeight: 1.6 }}>
              Our consultants will prepare a customized plan based on your results. Fill out a quick form and our team will reach out within 24 hours.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
              <a
                href={FREE_AUDIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("get_detailed_plan_clicked", { location: "report" })}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.9rem 2rem", borderRadius: "12px",
                  background: "linear-gradient(135deg, #1FA3A8, #0B3C6D)", color: "white",
                  fontWeight: 700, fontSize: "1rem", textDecoration: "none",
                  boxShadow: "0 4px 15px rgba(31,163,168,0.3)",
                  transition: "all 0.3s ease",
                }}
              >
                <Send size={18} /> Get My Detailed Plan <ArrowRight size={16} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_clicked", { location: "report" })}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.9rem 2rem", borderRadius: "12px",
                  background: "linear-gradient(135deg, #2E6FA7, #4FC3C7)", color: "white",
                  fontWeight: 700, fontSize: "1rem", textDecoration: "none",
                  boxShadow: "0 4px 15px rgba(46,111,167,0.3)",
                }}
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Disclaimer */}
          <p style={{ fontSize: "0.8rem", color: "#9CA3AF", textAlign: "center", marginTop: "1.5rem" }}>
            By clicking above, you&apos;ll be directed to our consultation form on infigrowthconsulting.com.
            Our team will contact you within 24 hours.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
