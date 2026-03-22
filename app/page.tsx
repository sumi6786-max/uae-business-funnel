"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Calculator, Lightbulb, FileText, Shield, Globe, MessageCircle, ArrowRight, CheckCircle2, Building2, Briefcase, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { trackEvent } from "@/lib/analytics";

const features = [
  {
    icon: Calculator,
    title: "Cost Calculator",
    description: "Get a realistic cost estimate for your UAE business setup — license, visas, office, and more.",
    href: "/cost-calculator",
    gradient: "linear-gradient(135deg, #1FA3A8, #4FC3C7)",
  },
  {
    icon: Lightbulb,
    title: "Idea Validator",
    description: "Score your business idea against UAE market demand, competition, and launch complexity.",
    href: "/idea-validator",
    gradient: "linear-gradient(135deg, #2E6FA7, #4FC3C7)",
  },
  {
    icon: FileText,
    title: "Personalized Report",
    description: "Get a combined roadmap with your cost estimate, idea score, and recommended next steps.",
    href: "/report",
    gradient: "linear-gradient(135deg, #0B3C6D, #2E6FA7)",
  },
];

const trustPoints = [
  { icon: Shield, text: "Expert guidance on Free Zone vs Mainland setup" },
  { icon: Globe, text: "100% foreign ownership options available" },
  { icon: CheckCircle2, text: "Transparent pricing — no hidden fees" },
  { icon: MessageCircle, text: "Direct WhatsApp support from our consultants" },
];

const highlights = [
  { icon: Building2, value: "Free Zone & Mainland", label: "Setup Options" },
  { icon: Briefcase, value: "100% Ownership", label: "For Foreign Investors" },
  { icon: Clock, value: "Fast Setup", label: "Business in Days" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  useEffect(() => {
    trackEvent("landing_page_viewed");
  }, []);
  return (
    <div>
      {/* Hero Section — Dubai Skyline Background */}
      <section style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "600px",
        display: "flex",
        flexDirection: "column",
      }}>
        {/* Background Skyline Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/start-your-business-uae/dubai-skyline.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 60%",
          }}
        />
        {/* Dark gradient overlay for text readability */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(11,60,109,0.88) 0%, rgba(11,60,109,0.75) 40%, rgba(11,60,109,0.65) 70%, rgba(11,60,109,0.85) 100%)",
        }} />
        {/* Subtle grid pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        {/* Floating decorative elements */}
        <div style={{
          position: "absolute", top: "10%", right: "10%", width: "200px", height: "200px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)",
          animation: "float 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "15%", left: "5%", width: "150px", height: "150px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)",
          animation: "float 10s ease-in-out infinite reverse",
        }} />

        <div className="container-default" style={{ position: "relative", zIndex: 1, flex: 1, display: "flex", alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: "center",
              padding: "5.5rem 0 5rem",
              maxWidth: "750px",
              margin: "0 auto",
              width: "100%",
            }}
          >
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 1.1rem",
              borderRadius: "100px",
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(12px)",
              color: "rgba(255,255,255,0.9)",
              fontSize: "0.85rem",
              fontWeight: 500,
              marginBottom: "1.75rem",
              border: "1px solid rgba(255,255,255,0.12)",
            }}>
              <Globe size={16} />
              Free Tools — No Registration Required
            </div>

            <h1 style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              lineHeight: 1.12,
              color: "white",
              marginBottom: "1.25rem",
              textShadow: "0 2px 20px rgba(0,0,0,0.2)",
            }}>
              Start Your Business<br />
              <span style={{ color: "#4FC3C7" }}>in the UAE</span>
            </h1>

            <p style={{
              fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
              color: "rgba(255,255,255,0.8)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: "560px",
              marginLeft: "auto",
              marginRight: "auto",
              textShadow: "0 1px 8px rgba(0,0,0,0.1)",
            }}>
              Calculate your setup costs, validate your business idea, and get a personalized
              roadmap — all for free. Powered by InfiGrowth Consulting.
            </p>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              justifyContent: "center",
            }}>
              <Link
                href="/cost-calculator"
                onClick={() => trackEvent("homepage_cta_click", { target: "calculator" })}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.95rem 2.2rem",
                  background: "white",
                  color: "#0B3C6D",
                  fontWeight: 700,
                  fontSize: "1rem",
                  borderRadius: "12px",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
                }}
              >
                Start Now <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/971568737667?text=Hi%2C%20I%27m%20interested%20in%20starting%20a%20business%20in%20the%20UAE"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_clicked", { location: "hero" })}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.95rem 2.2rem",
                  background: "rgba(255,255,255,0.12)",
                  backdropFilter: "blur(8px)",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "1rem",
                  borderRadius: "12px",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.2)",
                  transition: "all 0.3s ease",
                }}
              >
                <MessageCircle size={18} /> Chat with Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom wave divider */}
        <div style={{ position: "relative", marginTop: "-1px", zIndex: 1 }}>
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%" }}>
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="#F3F6FB"/>
          </svg>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: "#F3F6FB", paddingBottom: "1rem" }}>
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            {highlights.map((hl) => (
              <div key={hl.label} style={{
                textAlign: "center",
                padding: "1.25rem 0.5rem",
              }}>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "12px",
                  background: "linear-gradient(135deg, rgba(31,163,168,0.1), rgba(11,60,109,0.06))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 0.75rem",
                }}>
                  <hl.icon size={22} color="#1FA3A8" />
                </div>
                <div style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#0B3C6D",
                  lineHeight: 1.2,
                  marginBottom: "0.2rem",
                }}>
                  {hl.value}
                </div>
                <div style={{ color: "#6B7280", fontSize: "0.8rem", fontWeight: 500 }}>
                  {hl.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="section-padding" style={{ background: "#F3F6FB" }}>
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <h2 style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
              fontWeight: 700,
              color: "#0B3C6D",
              marginBottom: "0.75rem",
            }}>
              Your UAE Business Setup Toolkit
            </h2>
            <p style={{ color: "#6B7280", fontSize: "1.05rem", maxWidth: "500px", margin: "0 auto" }}>
              Three powerful free tools to plan, validate, and launch your business.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {features.map((feature, i) => (
              <motion.div key={feature.title} variants={item}>
                <Link
                  href={feature.href}
                  style={{
                    display: "block",
                    background: "white",
                    borderRadius: "18px",
                    padding: "2.25rem 2rem",
                    textDecoration: "none",
                    border: "1px solid rgba(11,60,109,0.06)",
                    boxShadow: "0 2px 12px rgba(11,60,109,0.04)",
                    transition: "all 0.3s ease",
                    height: "100%",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  className="feature-card"
                >
                  {/* Decorative corner accent */}
                  <div style={{
                    position: "absolute", top: 0, right: 0,
                    width: "100px", height: "100px",
                    background: feature.gradient,
                    opacity: 0.04,
                    borderRadius: "0 18px 0 100%",
                  }} />
                  <div style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "14px",
                    background: feature.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.25rem",
                    boxShadow: `0 4px 16px ${i === 0 ? "rgba(31,163,168,0.2)" : i === 1 ? "rgba(46,111,167,0.2)" : "rgba(11,60,109,0.2)"}`,
                  }}>
                    <feature.icon size={26} color="white" />
                  </div>
                  <h3 style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    color: "#0B3C6D",
                    marginBottom: "0.5rem",
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{ color: "#6B7280", fontSize: "0.95rem", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                    {feature.description}
                  </p>
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    color: "#1FA3A8",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                  }}>
                    Get Started <ArrowRight size={16} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Points */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center", marginBottom: "2.5rem" }}
          >
            <h2 style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "clamp(1.5rem, 3.5vw, 2rem)",
              fontWeight: 700,
              color: "#0B3C6D",
              marginBottom: "0.75rem",
            }}>
              Why InfiGrowth?
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {trustPoints.map((point, i) => (
              <motion.div
                key={i}
                variants={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1.25rem 1.5rem",
                  borderRadius: "14px",
                  background: "#F3F6FB",
                  border: "1px solid rgba(11,60,109,0.05)",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, rgba(31,163,168,0.12), rgba(11,60,109,0.06))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <point.icon size={22} color="#1FA3A8" />
                </div>
                <span style={{ fontWeight: 500, color: "#1F2937", fontSize: "0.95rem" }}>
                  {point.text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        background: "linear-gradient(135deg, #0B3C6D, #164e80, #1FA3A8)",
        padding: "4.5rem 0",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative elements */}
        <div style={{
          position: "absolute", top: "-60px", right: "-40px", width: "250px", height: "250px",
          borderRadius: "50%", background: "rgba(79,195,199,0.06)",
          animation: "float 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "-30px", left: "10%", width: "150px", height: "150px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)",
          animation: "float 10s ease-in-out infinite reverse",
        }} />
        <div className="container-default" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
              fontWeight: 700,
              color: "white",
              marginBottom: "0.75rem",
            }}>
              Ready to Take the First Step?
            </h2>
            <p style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "1.05rem",
              maxWidth: "500px",
              margin: "0 auto 2rem",
            }}>
              Use our free tools and get personalized guidance for your UAE business journey.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
              <Link
                href="/cost-calculator"
                onClick={() => trackEvent("homepage_cta_click", { target: "calculator_bottom" })}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.95rem 2.2rem",
                  background: "white",
                  color: "#0B3C6D",
                  fontWeight: 700,
                  borderRadius: "12px",
                  textDecoration: "none",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                }}
              >
                Start Now <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/971568737667?text=Hi%2C%20I%27m%20interested%20in%20starting%20a%20business%20in%20the%20UAE"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_clicked", { location: "bottom_cta" })}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.95rem 2.2rem",
                  background: "rgba(255,255,255,0.1)",
                  color: "white",
                  fontWeight: 600,
                  borderRadius: "12px",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        :global(.feature-card:hover) {
          transform: translateY(-4px);
          box-shadow: 0 12px 36px rgba(11, 60, 109, 0.1) !important;
          border-color: rgba(31, 163, 168, 0.15) !important;
        }
      `}</style>
    </div>
  );
}
