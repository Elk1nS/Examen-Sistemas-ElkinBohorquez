import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AmortizationPlan, { ClienteInfo } from "../components/AmortizationPlan";
import LoanForm, { LoanFormValues } from "../components/LoanForm";
import "../global.css";
import useLoanCalculator from "../hooks/useLoanCalculator";

export default function App() {
  const { plan, entregaP, calculatePlan } = useLoanCalculator();
  const [clienteInfo, setClienteInfo] = useState<ClienteInfo | null>(null);

    const handleCalculate = (values: LoanFormValues) => {
    const {
      clienteNombre,
      clienteId,
      phone,
      fechaDesembolso,
      cantidad,
      tasaAnual,
      plazoMeses,
      svsdTarifa,
        } = values;

        setClienteInfo({
      clienteNombre,
      clienteId,
      phone,
      fechaDesembolso,
      cantidad,
      tasaAnual,
      plazoMeses,
        });

        calculatePlan({
      cantidad,
      tasaAnual,
      plazoMeses,
      svsdTarifa,
        });
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-900 px-4 pt-4">
      <StatusBar style="light" />
      <LoanForm onSubmit={handleCalculate} />
      <AmortizationPlan
        plan={plan}
        entregaP={entregaP}
        clienteInfo={clienteInfo}
      />
        </SafeAreaView>
  );
}
