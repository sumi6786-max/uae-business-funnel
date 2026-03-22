"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL = "https://wa.me/971568737667?text=Hi%2C%20I%27m%20interested%20in%20starting%20a%20business%20in%20the%20UAE";

export default function Header() {
  const rawPathname = usePathname();
  const pathname = rawPathname.replace(/^\/start-your-business-uae/, "") || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/cost-calculator", label: "Cost Calculator" },
    { href: "/idea-validator", label: "Idea Validator" },
    { href: "/report", label: "Report" },
  ];

  return (
    <header className="header">
      <div className="container-default header-inner">
        {/* Logo */}
        <Link href="/" className="header-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/start-your-business-uae/logo.png"
            alt="InfiGrowth"
            width={44}
            height={44}
            className="header-logo-img"
          />
          <div className="header-logo-text">
            <span className="header-logo-name">InfiGrowth</span>
            <span className="header-logo-tagline">UAE Business Setup</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="header-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`header-nav-link ${pathname === item.href ? "active" : ""}`}
              onClick={() => trackEvent("nav_item_clicked", { target: item.label })}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* WhatsApp CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="header-whatsapp"
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="header-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="header-mobile-menu">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`header-mobile-link ${pathname === item.href ? "active" : ""}`}
              onClick={() => { setMobileOpen(false); trackEvent("nav_item_clicked", { target: item.label }); }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="header-mobile-whatsapp"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      )}

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 1px solid rgba(11, 60, 109, 0.06);
          box-shadow: 0 1px 8px rgba(11, 60, 109, 0.04);
        }
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
          gap: 1rem;
        }
        .header-logo {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          flex-shrink: 0;
        }
        .header-logo-text {
          display: flex;
          flex-direction: column;
        }
        .header-logo-name {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          color: #0B3C6D;
          line-height: 1.2;
        }
        .header-logo-tagline {
          font-size: 0.68rem;
          color: #1FA3A8;
          font-weight: 500;
          letter-spacing: 0.03em;
        }
        .header-nav {
          display: none;
          gap: 0.15rem;
        }
        @media (min-width: 768px) {
          .header-nav { display: flex; }
        }
        .header-nav-link {
          padding: 0.5rem 0.9rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #4B5563;
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.2s ease;
          position: relative;
        }
        .header-nav-link:hover {
          color: #0B3C6D;
          background: rgba(11, 60, 109, 0.04);
        }
        .header-nav-link.active {
          color: #0B3C6D;
          background: rgba(11, 60, 109, 0.06);
          font-weight: 600;
        }
        .header-whatsapp {
          display: none;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1.1rem;
          background: linear-gradient(135deg, #1FA3A8, #0B3C6D);
          color: white;
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.3s ease;
          flex-shrink: 0;
          box-shadow: 0 2px 10px rgba(31, 163, 168, 0.2);
        }
        @media (min-width: 768px) {
          .header-whatsapp { display: flex; }
        }
        .header-whatsapp:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(31, 163, 168, 0.35);
        }
        .header-mobile-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: #0B3C6D;
          cursor: pointer;
          padding: 0.5rem;
        }
        @media (min-width: 768px) {
          .header-mobile-toggle { display: none; }
        }
        .header-mobile-menu {
          display: flex;
          flex-direction: column;
          padding: 1rem;
          gap: 0.25rem;
          border-top: 1px solid rgba(11, 60, 109, 0.06);
          animation: fadeIn 0.2s ease-out;
        }
        @media (min-width: 768px) {
          .header-mobile-menu { display: none; }
        }
        .header-mobile-link {
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          font-weight: 500;
          color: #4B5563;
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .header-mobile-link:hover,
        .header-mobile-link.active {
          color: #0B3C6D;
          background: rgba(11, 60, 109, 0.04);
        }
        .header-mobile-whatsapp {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.5rem;
          padding: 0.75rem 1rem;
          background: linear-gradient(135deg, #1FA3A8, #0B3C6D);
          color: white;
          font-weight: 600;
          border-radius: 10px;
          text-decoration: none;
          text-align: center;
          justify-content: center;
        }
      `}</style>
    </header>
  );
}
