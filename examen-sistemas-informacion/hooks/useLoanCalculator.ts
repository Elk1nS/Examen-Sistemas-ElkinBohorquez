import { useState } from "react";
import "../global.css";

export interface AmortizationRow {
  installmentNumber: number;
  days: number;
  interest: number;
  principal: number;
  svsd: number;
  totalPayment: number;
  remainingPrincipal: number;
}

interface CalculatePlanInput {
  cantidad: string;
  tasaAnual: string;   
  plazoMeses: string;   
  svsdTarifa: number;     
}

interface CalculateLateInterestInput {
  principalDue: number;
  tasaAnual: number;   
  daysLate: number;
}

function useLoanCalculator() {
  const [plan, setPlan] = useState<AmortizationRow[]>([]);
  const [entregaP, setInstallment] = useState<number | null>(null);

  // Cálculo de cuota nivelada
  const calculatePlan = ({
    cantidad,
    tasaAnual,
    plazoMeses,
    svsdTarifa,
  }: CalculatePlanInput) => {
    const P = Number(cantidad);
    const n = Number(plazoMeses);
    const annual = Number(tasaAnual) / 100;

    if (!P || !n || !annual) {
      setPlan([]);
      setInstallment(null);
      return;
    }

    //tasa anual / 12   
    const monthlyRate = annual / 12;

    // Cuota nivelada sin SVSD:
    let installmentWithoutSVSD: number;
    if (monthlyRate === 0) {
      installmentWithoutSVSD = P / n;
    } else {
      const factor = Math.pow(1 + monthlyRate, n);
      installmentWithoutSVSD =
        (P * monthlyRate * factor) / (factor - 1);
    }

    let remaining = P;
    const rows: AmortizationRow[] = [];

    for (let k = 1; k <= n; k++) { 
      const interest = remaining * monthlyRate;

      const principal = installmentWithoutSVSD - interest;

      const svsd = Math.max(remaining * svsdTarifa, 2);

      const totalPayment = installmentWithoutSVSD + svsd;
      const newRemaining = remaining - principal;

      rows.push({
        installmentNumber: k,
        days: 30,
        interest,
        principal,
        svsd,
        totalPayment,
        remainingPrincipal: newRemaining > 0 ? newRemaining : 0,
      });

      remaining = newRemaining;
    }

    setInstallment(installmentWithoutSVSD);
    setPlan(rows);
  };

  const calculateLateInterest = ({
    principalDue,
    tasaAnual,
    daysLate,
  }: CalculateLateInterestInput): number => {
    const principal = Number(principalDue);
    const annual = Number(tasaAnual) / 100;
    const days = Number(daysLate);

    if (!principal || !annual || !days) return 0;

    const moratoryRate = annual * 0.5;
    const moratoryInterest =
      principal * (moratoryRate / 360) * days;

    return moratoryInterest;
  };

  return {
    plan,
    entregaP,
    calculatePlan,
    calculateLateInterest,
  };
}

export default useLoanCalculator;
