"use client";

import { Mail, Phone, MapPin, Award, ArrowRight, MessageCircle } from "lucide-react";

const YEAR = new Date().getFullYear();

const companyLinks = [
  { label: "About Us", href: "https://infigrowthconsulting.com/about" },
  { label: "Services", href: "https://infigrowthconsulting.com/services" },
  { label: "Insights", href: "https://infigrowthconsulting.com/insights" },
  { label: "Case Studies", href: "https://infigrowthconsulting.com/case-studies" },
  { label: "Contact", href: "https://infigrowthconsulting.com/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "https://infigrowthconsulting.com/privacy" },
  { label: "Terms of Service", href: "https://infigrowthconsulting.com/terms" },
  { label: "Disclaimer", href: "https://infigrowthconsulting.com/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* CTA Banner */}
      <div className="footer-cta">
        <div className="footer-cta-deco footer-cta-deco-1" />
        <div className="footer-cta-deco footer-cta-deco-2" />
        <div className="footer-cta-deco footer-cta-deco-3" />
        <div className="container-default footer-cta-inner">
          <div className="footer-cta-text">
            <h2 className="footer-cta-title">Build, Grow &amp; Automate with Infigrowth</h2>
            <p className="footer-cta-desc">
              Partner with Dubai&apos;s leading business and technology consulting firm. Launch your vision, scale your operations, and automate for the future.
            </p>
          </div>
          <div className="footer-cta-actions">
            <a
              href="https://infigrowthconsulting.com/#free-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-cta-btn-primary"
            >
              Get Your Detailed Business Plan <ArrowRight size={18} />
            </a>
            <a
              href="https://wa.me/971568737667"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-cta-btn-secondary"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container-default footer-main-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/start-your-business-uae/logo.png"
                alt="InfiGrowth"
                width={40}
                height={40}
                style={{ borderRadius: "8px" }}
              />
              <div className="footer-logo-name">InfiGrowth</div>
            </div>
            <p className="footer-tagline">From Insight to Impact</p>
            <p className="footer-company-name">Infigrowth Management Consultancy - FZCO</p>
            <p className="footer-company-location">Dubai, United Arab Emirates</p>

            <div className="footer-license-card">
              <Award size={18} className="footer-license-icon" />
              <div>
                <p className="footer-license-title">Licensed &amp; Registered Business</p>
                <p className="footer-license-detail">License Authority: Dubai Integrated Economic Zone Authority</p>
                <p className="footer-license-detail">License Number: 77392</p>
              </div>
            </div>
          </div>

          {/* Company Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            {companyLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                {link.label}
              </a>
            ))}
          </div>

          {/* Legal Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Legal</h4>
            {legalLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Row */}
      <div className="footer-contact-row">
        <div className="container-default footer-contact-grid">
          <h4 className="footer-contact-heading">Contact</h4>
          <div className="footer-contact-items">
            <div className="footer-contact-item">
              <MapPin size={16} className="footer-contact-icon" />
              <div>
                M-02, M Floor,<br />
                RYTSS Real Estate LLC,<br />
                CBD Bank Building,<br />
                Near Sharaf DG Metro – Exit 1,<br />
                Al Mankhool, Dubai, UAE
              </div>
            </div>
            <a href="mailto:info@infigrowth.ae" className="footer-contact-item footer-contact-link">
              <Mail size={16} className="footer-contact-icon" />
              <span>info@infigrowth.ae</span>
            </a>
            <a href="tel:+971568737667" className="footer-contact-item footer-contact-link">
              <Phone size={16} className="footer-contact-icon" />
              <span>+971 568-737-667</span>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <div className="container-default">
          <p>© {YEAR} Infigrowth Management Consultancy. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          margin-top: auto;
        }

        /* ─── CTA Banner ─── */
        .footer-cta {
          background: linear-gradient(135deg, #0B3C6D 0%, #164e80 30%, #1FA3A8 70%, #0B3C6D 100%);
          background-size: 200% 200%;
          animation: gradient-shift 10s ease infinite;
          position: relative;
          overflow: hidden;
        }
        .footer-cta-deco {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .footer-cta-deco-1 {
          width: 300px; height: 300px;
          top: -100px; right: -50px;
          background: radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%);
          animation: float 8s ease-in-out infinite;
        }
        .footer-cta-deco-2 {
          width: 200px; height: 200px;
          bottom: -60px; left: 10%;
          background: radial-gradient(circle, rgba(79,195,199,0.08) 0%, transparent 70%);
          animation: float 6s ease-in-out infinite reverse;
        }
        .footer-cta-deco-3 {
          width: 150px; height: 150px;
          top: 20%; left: 50%;
          border: 1px solid rgba(255,255,255,0.04);
          animation: float 10s ease-in-out infinite;
        }
        .footer-cta-inner {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 2rem;
          padding: 4.5rem 0;
        }
        .footer-cta-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: clamp(1.5rem, 3.5vw, 2.2rem);
          color: white;
          margin-bottom: 0.75rem;
        }
        .footer-cta-desc {
          color: rgba(255,255,255,0.75);
          font-size: 1.05rem;
          max-width: 600px;
          line-height: 1.7;
          margin: 0 auto;
        }
        .footer-cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
        }
        .footer-cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: white;
          color: #0B3C6D;
          font-weight: 700;
          font-size: 1rem;
          border-radius: 12px;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(255,255,255,0.15);
        }
        .footer-cta-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(255,255,255,0.25);
        }
        .footer-cta-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(8px);
          color: white;
          font-weight: 600;
          font-size: 1rem;
          border-radius: 12px;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,0.15);
          transition: all 0.3s ease;
        }
        .footer-cta-btn-secondary:hover {
          background: rgba(255,255,255,0.15);
          transform: translateY(-2px);
        }

        /* ─── Main Footer ─── */
        .footer-main {
          background: linear-gradient(180deg, #0a3460 0%, #071e3a 100%);
          padding: 3.5rem 0 2.5rem;
        }
        .footer-main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }
        @media (min-width: 768px) {
          .footer-main-grid {
            grid-template-columns: 2fr 1fr 1fr;
          }
        }

        /* Brand */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        .footer-logo-name {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.3rem;
          color: white;
        }
        .footer-tagline {
          font-size: 0.9rem;
          color: #4FC3C7;
          margin-bottom: 1rem;
          font-weight: 500;
        }
        .footer-company-name {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          font-weight: 600;
          margin-bottom: 0.25rem;
        }
        .footer-company-location {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.5);
          margin-bottom: 1.25rem;
        }

        /* License Card */
        .footer-license-card {
          display: flex;
          gap: 0.75rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 1rem 1.25rem;
          max-width: 420px;
        }
        .footer-license-icon {
          color: #D4AF37;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .footer-license-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: rgba(255,255,255,0.9);
          margin-bottom: 0.3rem;
        }
        .footer-license-detail {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.45);
          line-height: 1.5;
        }

        /* Columns */
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .footer-col-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          color: white;
          margin-bottom: 0.5rem;
        }
        .footer-link {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #4FC3C7;
        }

        /* ─── Contact Row ─── */
        .footer-contact-row {
          background: #071e3a;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 2rem 0;
        }
        .footer-contact-heading {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          color: white;
          margin-bottom: 1rem;
        }
        .footer-contact-items {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .footer-contact-items {
            grid-template-columns: 2fr 1fr 1fr;
            align-items: start;
          }
        }
        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.55);
          line-height: 1.6;
        }
        .footer-contact-link {
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .footer-contact-link:hover {
          color: #4FC3C7;
        }
        .footer-contact-icon {
          color: rgba(255,255,255,0.4);
          flex-shrink: 0;
          margin-top: 3px;
        }

        /* ─── Copyright ─── */
        .footer-copyright {
          background: #071e3a;
          border-top: 1px solid rgba(255,255,255,0.04);
          padding: 1.25rem 0;
          text-align: center;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.35);
        }

        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </footer>
  );
}
