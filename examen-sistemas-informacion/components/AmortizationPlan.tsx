import React from "react";
import {
    FlatList,
    ScrollView,
    Text,
    View,
} from "react-native";
import "../global.css";
import { AmortizationRow } from "../hooks/useLoanCalculator";

export interface ClienteInfo {
  clienteNombre: string;
  clienteId: string;
  phone: string;
  fechaDesembolso: string;
  cantidad: string;
  tasaAnual: string;
  plazoMeses: string;
}

interface AmortizationPlanProps {
  plan: AmortizationRow[];
  entregaP: number | null;
  clienteInfo: ClienteInfo | null;
}

export default function AmortizationPlan({
  plan,
  entregaP,
  clienteInfo,
}: AmortizationPlanProps) {
  if (!plan || plan.length === 0 || entregaP === null) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-slate-400 text-center text-sm">
          Ingresa los datos del préstamo para ver el plan de amortización.
        </Text>
      </View>
    );
  }

  const totalInterest = plan.reduce((acc, r) => acc + r.interest, 0);
  const totalSVSD = plan.reduce((acc, r) => acc + r.svsd, 0);
  const totalPaid = plan.reduce((acc, r) => acc + r.totalPayment, 0);

  const renderItem = ({ item }: { item: AmortizationRow }) => (
    <View className="flex-row py-1.5 border-b border-slate-900">
      <Text className="flex-1 text-slate-100 text-xs text-center">
        {item.installmentNumber}
      </Text>
      <Text className="flex-1 text-slate-100 text-xs text-right px-1">
        {item.interest.toFixed(2)}
      </Text>
      <Text className="flex-1 text-slate-100 text-xs text-right px-1">
        {item.principal.toFixed(2)}
      </Text>
      <Text className="flex-1 text-slate-100 text-xs text-right px-1">
        {item.svsd.toFixed(2)}
      </Text>
      <Text className="flex-1 text-slate-100 text-xs text-right px-1">
        {item.totalPayment.toFixed(2)}
      </Text>
      <Text className="flex-1 text-slate-100 text-xs text-right px-1">
        {item.remainingPrincipal.toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View className="flex-1 bg-slate-950 rounded-xl p-3">
      {clienteInfo && (
        <View className="mb-2">
          <Text className="text-white text-base font-semibold">
            Resumen del prestamo:
          </Text>
          <Text className="text-slate-300 text-xs">
            Cliente:{" "}
            <Text className="font-semibold">
              {clienteInfo.clienteNombre}
            </Text>
          </Text>
          {clienteInfo.clienteId ? (
            <Text className="text-slate-300 text-xs">
              Identidad: {clienteInfo.clienteId}
            </Text>
          ) : null}
          {clienteInfo.phone ? (
            <Text className="text-slate-300 text-xs">
              Teléfono: {clienteInfo.phone}
            </Text>
          ) : null}
          <Text className="text-slate-300 text-xs">
            Monto: {clienteInfo.cantidad} | Tasa anual:{" "}
            {clienteInfo.tasaAnual}% | Plazo:{" "}
            {clienteInfo.plazoMeses} meses
          </Text>
          {clienteInfo.fechaDesembolso ? (
            <Text className="text-slate-300 text-xs">
              Fecha desembolso: {clienteInfo.fechaDesembolso}
            </Text>
          ) : null}
        </View>
      )}

      <Text className="text-white text-lg font-semibold mb-1">
        Plan de amortizacion:
      </Text>

      <Text className="text-slate-300 text-xs">
        Cuota sin SVSD:{" "}
        <Text className="text-white-400 font-semibold">
          {entregaP.toFixed(2)}
        </Text>
      </Text>
      <Text className="text-slate-300 text-xs">
        Intereses totales:{" "}
        <Text className="text-white-400 font-semibold">
          {totalInterest.toFixed(2)}
        </Text>{" "}
        | SVSD total:{" "}
        <Text className="text-white-400 font-semibold">
          {totalSVSD.toFixed(2)}
        </Text>
      </Text>
      <Text className="text-slate-300 text-xs mb-2">
        Total pagado (cuota + SVSD):{" "}
        <Text className="text-white-400 font-semibold">
          {totalPaid.toFixed(2)}
        </Text>
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View className="flex-row bg-slate-900 rounded-t-lg py-1.5">
            <Text className="flex-1 text-slate-100 text-xs font-semibold text-center">
              #
            </Text>
            <Text className="flex-1 text-slate-100 text-xs font-semibold text-left px-1">
              Interés
            </Text>
            <Text className="flex-1 text-slate-100 text-xs font-semibold text-left px-1">
              Principal
            </Text>
            <Text className="flex-1 text-slate-100 text-xs font-semibold text-left px-1">
              SVSD
            </Text>
            <Text className="flex-1 text-slate-100 text-xs font-semibold text-left px-1">
              Cuota total
            </Text>
            <Text className="flex-1 text-slate-100 text-xs font-semibold text-left px-1">
              Saldo
            </Text>
          </View>

          <FlatList
            data={plan}
            keyExtractor={(item) =>
              item.installmentNumber.toString()
            }
            renderItem={renderItem}
          />
        </View>
      </ScrollView>
    </View>
  );
}
