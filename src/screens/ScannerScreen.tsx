import { CameraView, useCameraPermissions } from "expo-camera";
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { styles } from '../styles/styles';
import { useRef, useState } from 'react';
import type { BarcodeScanningResult } from 'expo-camera';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';

export default function ScannerScreen({ navigation }: NativeStackScreenProps<AuthStackParamList, 'Skaitytuvas'>) {
    const [permission, requestPermission] = useCameraPermissions();
    const [code, setCode] = useState<string | null>(null);
    const hasScanned = useRef(false);

    if (!permission) {
        return <ActivityIndicator />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                {permission.canAskAgain ? (
                    <Pressable
                        accessibilityRole="button"
                        style={styles.authButton}
                        onPress={() => void requestPermission()}
                    >
                        <Text style={styles.authButtonText}>Leisti naudoti kamerą</Text>
                    </Pressable>
                ) : (
                    <Text>Ijunk kameros leidima telefono nustatymose.</Text>
                )}
            </View>
        )
    }

    function handleScan({ data }: BarcodeScanningResult) {
        if (hasScanned.current) {
            return;
        }

        hasScanned.current = true;
        setCode(data);
    }

    if (code !== null) {
        return (
            <View style={styles.container}>
                <Text>Nuskaitytas kodas</Text>
                <Text selectable>{code}</Text>
            </View>
        );
    }

    return (
        <CameraView
            style={styles.scannerCamera}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={handleScan}
        />
    );
}