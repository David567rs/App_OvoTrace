import * as MediaLibrary from "expo-media-library";
import * as FileSystem from "expo-file-system";
import { View, Text, Image, TouchableOpacity, Alert } from "react-native";
import { useEffect, useState } from "react";

export default function QRGenerado({ qrData }: { qrData: string }) {
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const guardarQR = async () => {
    try {
      const filename = FileSystem.documentDirectory + "qr.png";
      await FileSystem.writeAsStringAsync(filename, qrData.split(",")[1], {
        encoding: FileSystem.EncodingType.Base64,
      });
      await MediaLibrary.saveToLibraryAsync(filename);
      Alert.alert("Éxito", "Código QR guardado en tu galería.");
    } catch (err) {
      console.error("Error al guardar QR:", err);
      Alert.alert("Error", "No se pudo guardar el QR.");
    }
  };

  return (
    <View style={{ alignItems: "center", marginTop: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        Código QR generado
      </Text>

      <Image
        source={{ uri: qrData }}
        style={{ width: 220, height: 220, marginVertical: 20 }}
        resizeMode="contain"
      />

      <TouchableOpacity
        onPress={guardarQR}
        style={{
          backgroundColor: "#D68D3B",
          paddingHorizontal: 20,
          paddingVertical: 10,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Guardar QR</Text>
      </TouchableOpacity>
    </View>
  );
}


// import { useEffect, useState, useRef } from "react";
// import { View, Text, TouchableOpacity, Alert } from "react-native";
// import * as MediaLibrary from "expo-media-library";
// import ViewShot from "react-native-view-shot";
// import { QRCode } from "@masumdev/rn-qrcode";

// export default function QRGenerado({ qrValue }: { qrValue: string }) {
//   const [hasPermission, setHasPermission] = useState(false);
//   const viewShotRef = useRef<any>(null);

//   useEffect(() => {
//     (async () => {
//       const { status } = await MediaLibrary.requestPermissionsAsync();
//       setHasPermission(status === "granted");
//     })();
//   }, []);

//   const guardarQR = async () => {
//     try {
//       if (!hasPermission) {
//         Alert.alert("Permiso requerido", "Habilita el acceso a la galería.");
//         return;
//       }

//       const uri = await viewShotRef.current.capture();
//       await MediaLibrary.saveToLibraryAsync(uri);
//       Alert.alert("Éxito", "Código QR guardado en tu galería.");
//     } catch (err) {
//       console.error("Error al guardar QR:", err);
//       Alert.alert("Error", "No se pudo guardar el QR.");
//     }
//   };

//   return (
//     <View style={{ alignItems: "center", marginTop: 20 }}>
//       <Text style={{ fontSize: 18, fontWeight: "bold" }}>Código QR generado</Text>

//       <ViewShot ref={viewShotRef} options={{ format: "png", quality: 1 }}>
//         <QRCode
//           value={qrValue}
//           size={240}
//           includeBackground
//           gradient={{
//             type: "radial",
//             colors: [
//               { color: "#f0d9b5", offset: "0%" },
//               { color: "#a6784d", offset: "40%" },
//               { color: "#7b4f29", offset: "100%" },
//             ],
//           }}
//           logo={{
//             source: require("../../assets/img/pantallaInicio.png"),
//             backgroundColor: "white",
//             padding: 8,
//             borderRadius: 50,
//           }}
//         />
//       </ViewShot>

//       <TouchableOpacity
//         onPress={guardarQR}
//         style={{
//           backgroundColor: "#D68D3B",
//           paddingHorizontal: 20,
//           paddingVertical: 10,
//           borderRadius: 10,
//           marginTop: 10,
//         }}
//       >
//         <Text style={{ color: "#fff", fontWeight: "bold" }}>Guardar QR</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }
