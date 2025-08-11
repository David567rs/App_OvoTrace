import {
  OnSuccessfulScanProps,
  QRCodeScanner,
} from "@masumdev/rn-qrcode-scanner";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { addScanHistory } from "../services/scanHistory";


export default function TabTwoScreen() {
  const [data, setData] = useState<OnSuccessfulScanProps>();
  const [showScanner, setShowScanner] = useState(true);
  const router = useRouter();

  const handleScan = (data: OnSuccessfulScanProps) => {
    if (!data.code) {
      Alert.alert("Error", "El código QR está vacío.");
      return;
    }

    try {
      const parsed = JSON.parse(data.code);
      const loteId = parsed?.loteId;

      if (!loteId || typeof loteId !== "string") {
        throw new Error("loteId no válido");
      }

      Alert.alert("Código escaneado", `Lote ID: ${loteId}`, [
        {
          text: "Ver lote",
          onPress: () => router.push(`/detalleLote/${loteId}`),
        },
        {
          text: "Cancelar",
          onPress: () => setShowScanner(true),
          style: "cancel",
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "El código QR no es válido.");
      setShowScanner(true);
    }
    
  };

  useFocusEffect(
    useCallback(() => {
      setShowScanner(true);
      return () => setShowScanner(false);
    }, [])
  );

  return (
    <View style={styles.container}>
      {showScanner && (
        <QRCodeScanner
          core={{
            onSuccessfulScan: handleScan,
          }}
        />
      )}

      {data?.code && (
        <View style={styles.dataContainer}>
          <Text style={styles.text}>{data.code}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    textAlign: "center",
    fontWeight: "bold",
  },
  dataContainer: {
    height: 150,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    borderTopEndRadius: 25,
    borderTopStartRadius: 25,
  },
});
