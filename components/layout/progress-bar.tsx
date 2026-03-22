"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check } from "lucide-react";

const steps = [
  { href: "/", label: "Overview", shortLabel: "Start" },
  { href: "/cost-calculator", label: "Cost Calculator", shortLabel: "Cost" },
  { href: "/idea-validator", label: "Idea Validator", shortLabel: "Validate" },
  { href: "/report", label: "Your Report", shortLabel: "Report" },
];

function getStepIndex(pathname: string): number {
  const stripped = pathname.replace(/^\/start-your-business-uae/, "") || "/";
  const idx = steps.findIndex((s) => stripped === s.href);
  return idx >= 0 ? idx : 0;
}

export default function ProgressBar() {
  const pathname = usePathname();
  const current = getStepIndex(pathname);

  return (
    <div className="progress-bar-wrapper">
      <div className="container-default">
        <div className="progress-bar">
          {steps.map((step, i) => {
            const isCompleted = i < current;
            const isCurrent = i === current;

            return (
              <div key={step.href} className="progress-step-group">
                {/* Connector line */}
                {i > 0 && (
                  <div className={`progress-connector ${isCompleted ? "completed" : ""}`} />
                )}

                {/* Step */}
                <Link
                  href={step.href}
                  className={`progress-step ${isCurrent ? "current" : ""} ${isCompleted ? "completed" : ""}`}
                >
                  <span className="progress-circle">
                    {isCompleted ? <Check size={14} /> : <span>{i + 1}</span>}
                  </span>
                  <span className="progress-label">{step.label}</span>
                  <span className="progress-label-short">{step.shortLabel}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .progress-bar-wrapper {
          background: #F5F7FA;
          border-bottom: 1px solid rgba(31, 163, 168, 0.08);
          padding: 1rem 0;
        }
        .progress-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
        }
        .progress-step-group {
          display: flex;
          align-items: center;
        }
        .progress-connector {
          width: 40px;
          height: 2px;
          background: #E5E7EB;
          flex-shrink: 0;
        }
        @media (min-width: 640px) {
          .progress-connector { width: 60px; }
        }
        @media (min-width: 768px) {
          .progress-connector { width: 80px; }
        }
        .progress-connector.completed {
          background: linear-gradient(90deg, #1FA3A8, #4FC3C7);
        }
        .progress-step {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        .progress-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 600;
          background: #E5E7EB;
          color: #9CA3AF;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }
        .progress-step.current .progress-circle {
          background: linear-gradient(135deg, #1FA3A8, #0B3C6D);
          color: white;
          box-shadow: 0 0 0 4px rgba(31, 163, 168, 0.2);
        }
        .progress-step.completed .progress-circle {
          background: #1FA3A8;
          color: white;
        }
        .progress-label {
          display: none;
          font-size: 0.85rem;
          font-weight: 500;
          color: #9CA3AF;
        }
        .progress-label-short {
          display: block;
          font-size: 0.75rem;
          font-weight: 500;
          color: #9CA3AF;
        }
        @media (min-width: 640px) {
          .progress-label { display: block; }
          .progress-label-short { display: none; }
        }
        .progress-step.current .progress-label,
        .progress-step.current .progress-label-short {
          color: #0B3C6D;
          font-weight: 600;
        }
        .progress-step.completed .progress-label,
        .progress-step.completed .progress-label-short {
          color: #1FA3A8;
        }
        .progress-step:hover .progress-label,
        .progress-step:hover .progress-label-short {
          color: #1FA3A8;
        }
      `}</style>
    </div>
  );
}
