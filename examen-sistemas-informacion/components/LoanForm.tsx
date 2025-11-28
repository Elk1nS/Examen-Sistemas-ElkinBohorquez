import React, { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import "../global.css";

export interface LoanFormValues {
  clienteNombre: string;
  clienteId: string;
  phone: string;
  fechaDesembolso: string; 
  cantidad: string;
  tasaAnual: string;
  plazoMeses: string;
  svsdTarifa: number;
}

interface LoanFormProps {
  onSubmit: (values: LoanFormValues) => void;
}

export default function LoanForm({ onSubmit }: LoanFormProps) {
  const [clienteNombre, setClienteNombre] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [phone, setPhone] = useState("");
  const [fechaDesembolso, setFechaDesembolso] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [tasaAnual, setTasaAnual] = useState("");
  const [plazoMeses, setPlazoMeses] = useState("");
  const [svsdTarifaTexto, setSvdsRateText] = useState("0.15"); 

  const handlePress = () => {
    if (!clienteNombre || !cantidad || !tasaAnual || !plazoMeses) {
      Alert.alert(
        "Campos requeridos:",
        "Todos los campos son requeridos, por favor ingrese los datos!"
      );
      return;
    }

    const numericSvds =
      svsdTarifaTexto && !isNaN(Number(svsdTarifaTexto))
        ? Number(svsdTarifaTexto) / 100
        : 0.0015; 

    onSubmit({
      clienteNombre,
      clienteId,
      phone,
      fechaDesembolso,
      cantidad,
      tasaAnual,
      plazoMeses,
      svsdTarifa: numericSvds,
    });
  };

  return (
    <View className="bg-slate-800 p-4 mb-3">
      <Text className="text-white text-lg font-semibold mb-3">
        Ingrese datos del cliente:
      </Text>

      <Text className="text-slate-100 text-xs mt-1">Nombre completo:</Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        placeholder="Ejemplo: Juan Pérez"
        placeholderTextColor="#6b7280"
        value={clienteNombre}
        onChangeText={setClienteNombre}
      />

      <Text className="text-slate-100 text-xs mt-2">Num de Identidad:</Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        placeholder="Ejemplo: 0000-0000-00000"
        placeholderTextColor="#6b7280"
        value={clienteId}
        onChangeText={setClienteId}
      />

      <Text className="text-slate-100 text-xs mt-2">Telefono:</Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        keyboardType="phone-pad"
        placeholder="Ejemplo: 9999-9999"
        placeholderTextColor="#6b7280"
        value={phone}
        onChangeText={setPhone}
      />

      <Text className="text-slate-100 text-xs mt-2">
        Fecha de desembolso (YYYY-MM-DD)
      </Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        placeholder="Ejemplo: 2025-11-27"
        placeholderTextColor="#6b7280"
        value={fechaDesembolso}
        onChangeText={setFechaDesembolso}
      />

      <Text className="text-white text-lg font-semibold mt-4 mb-1">
        Ingtese datos del prestamo:
      </Text>

      <Text className="text-slate-100 text-xs mt-1">Monto:</Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        keyboardType="numeric"
        placeholder="Ejemplo: 10000"
        placeholderTextColor="#6b7280"
        value={cantidad}
        onChangeText={setCantidad}
      />

      <Text className="text-slate-100 text-xs mt-2">
        Tasa interés anual: 
      </Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        keyboardType="numeric"
        placeholder="Ejemplo: 15"
        placeholderTextColor="#6b7280"
        value={tasaAnual}
        onChangeText={setTasaAnual}
      />

      <Text className="text-slate-100 text-xs mt-2">Plazo en meses:</Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        keyboardType="numeric"
        placeholder="Ejemplo: 12"
        placeholderTextColor="#6b7280"
        value={plazoMeses}
        onChangeText={setPlazoMeses}
      />

      <Text className="text-slate-100 text-xs mt-2">
        SVSD mensual:
      </Text>
      <TextInput
        className="bg-slate-100 text-black rounded-lg px-3 py-2 mt-1 text-sm"
        keyboardType="numeric"
        placeholder="Ejemplo: 0.15"
        placeholderTextColor="#6b7280"
        value={svsdTarifaTexto}
        onChangeText={setSvdsRateText}
      />

      <TouchableOpacity
        className="mt-4 bg-blue-500 py-2.5 rounded-xl items-center"
        onPress={handlePress}
      >
        <Text className="text-white font-semibold text-base">
          Calcular el total del plan
        </Text>
      </TouchableOpacity>
    </View>
  );
}
