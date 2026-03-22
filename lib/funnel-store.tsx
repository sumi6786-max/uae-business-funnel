"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface CalculatorInputs {
  businessActivity: string;
  setupType: "freezone" | "mainland" | "not-sure" | "";
  numberOfVisas: number;
  officeRequirement: string;
  bankAccountSupport: boolean;
  vatComplianceSupport: boolean;
  websiteBrandingSupport: boolean;
}

export interface CalculatorResults {
  estimatedCostMin: number;
  estimatedCostMax: number;
  recommendedPath: string;
  timeline: string;
  breakdown: { label: string; amount: number }[];
  inclusions: string[];
  costFactors: string[];
}

export interface ValidatorInputs {
  businessIdea: string;
  targetCustomer: string;
  budgetRange: string;
  industry: string;
  uaeMarketFamiliarity: string;
}

export interface ValidatorResults {
  demandScore: number;
  competitionLevel: "Low" | "Medium" | "High";
  launchComplexity: "Low" | "Medium" | "High";
  marketReadiness: string;
  strengths: string[];
  risks: string[];
  recommendedNextStep: string;
  overallScore: number;
}

export interface LeadInfo {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  businessStage: string;
  message: string;
}

export interface FunnelState {
  calculatorInputs: CalculatorInputs | null;
  calculatorResults: CalculatorResults | null;
  validatorInputs: ValidatorInputs | null;
  validatorResults: ValidatorResults | null;
  leadInfo: LeadInfo | null;
  currentStep: number; // 0=landing, 1=calculator, 2=validator, 3=report
}

interface FunnelContextValue extends FunnelState {
  setCalculatorInputs: (inputs: CalculatorInputs) => void;
  setCalculatorResults: (results: CalculatorResults) => void;
  setValidatorInputs: (inputs: ValidatorInputs) => void;
  setValidatorResults: (results: ValidatorResults) => void;
  setLeadInfo: (info: LeadInfo) => void;
  setCurrentStep: (step: number) => void;
  resetFunnel: () => void;
}

// ── Defaults ───────────────────────────────────────────────────────────────────

const defaultState: FunnelState = {
  calculatorInputs: null,
  calculatorResults: null,
  validatorInputs: null,
  validatorResults: null,
  leadInfo: null,
  currentStep: 0,
};

const STORAGE_KEY = "uae-funnel-state";

// ── Context ────────────────────────────────────────────────────────────────────

const FunnelContext = createContext<FunnelContextValue | null>(null);

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FunnelState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as FunnelState;
        setState(parsed);
      }
    } catch {
      // ignore parse errors
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage on state change
  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // ignore storage errors
      }
    }
  }, [state, hydrated]);

  const setCalculatorInputs = useCallback((inputs: CalculatorInputs) => {
    setState((prev) => ({ ...prev, calculatorInputs: inputs }));
  }, []);

  const setCalculatorResults = useCallback((results: CalculatorResults) => {
    setState((prev) => ({ ...prev, calculatorResults: results }));
  }, []);

  const setValidatorInputs = useCallback((inputs: ValidatorInputs) => {
    setState((prev) => ({ ...prev, validatorInputs: inputs }));
  }, []);

  const setValidatorResults = useCallback((results: ValidatorResults) => {
    setState((prev) => ({ ...prev, validatorResults: results }));
  }, []);

  const setLeadInfo = useCallback((info: LeadInfo) => {
    setState((prev) => ({ ...prev, leadInfo: info }));
  }, []);

  const setCurrentStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  }, []);

  const resetFunnel = useCallback(() => {
    setState(defaultState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <FunnelContext.Provider
      value={{
        ...state,
        setCalculatorInputs,
        setCalculatorResults,
        setValidatorInputs,
        setValidatorResults,
        setLeadInfo,
        setCurrentStep,
        resetFunnel,
      }}
    >
      {hydrated ? children : null}
    </FunnelContext.Provider>
  );
}

export function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error("useFunnel must be used within FunnelProvider");
  return ctx;
}
