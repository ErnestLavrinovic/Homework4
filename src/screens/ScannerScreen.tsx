import { CameraView, useCameraPermissions } from "expo-camera";
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { styles } from '../styles/styles';
import { useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { LayoutRectangle } from 'react-native';
import type { BarcodeScanningResult } from "expo-camera";
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';

type Props = NativeStackScreenProps<AuthStackParamList, 'Skaitytuvas'>;

export default function ScannerScreen({ navigation }: Props) {
    const [permission, requestPermission] = useCameraPermissions();
    const guideRowLayout = useRef<LayoutRectangle | null>(null);
    const [isScanning, setIsScanning] = useState(false);

    const scanRequested = useRef(false);

    function toggleScanning() {
        scanRequested.current = !scanRequested.current;
        setIsScanning(scanRequested.current);
    }

    function handleScan({ data, cornerPoints }: BarcodeScanningResult) {
        const row = guideRowLayout.current;

        if (!scanRequested.current || !row || cornerPoints.length !== 4) {
            return;
        }

        const left = row.x + (row.width - row.height) / 2;
        const right = left + row.height;
        const bottom = row.y + row.height;

        const isInside = cornerPoints.every(({ x, y }) =>
            x >= left && x <= right && y >= row.y && y <= bottom,
        );

        if (!isInside) {
            return;
        }

        scanRequested.current = false;
        setIsScanning(false);
        navigation.replace('Priemimas', { code: data}) // kodo perdavimas
    }

    if (!permission) {
        return <ActivityIndicator />;
    }

    if (!permission.granted) { //permission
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

    return (
        <SafeAreaView style={styles.scannerCamera} edges={['bottom']}>
            <View style={styles.scannerCamera}>
                <CameraView
                    style={styles.scannerCamera}
                    facing="back"
                    barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                    onBarcodeScanned={handleScan}
                />
                <View style={styles.scannerOverlay} pointerEvents="none">
                    <View style={styles.scannerShade} />

                    <View style={styles.scannerGuideRow}
                        onLayout={({ nativeEvent }) => {
                            guideRowLayout.current = nativeEvent.layout;
                        }}
                    >
                        <View style={styles.scannerShade} />
                        <View style={styles.scannerGuide} />
                        <View style={styles.scannerShade} />
                    </View>

                    <View style={[styles.scannerShade, styles.scannerBottomShade]} />
                </View>
                <Pressable
                    accessibilityRole="button"
                    style={[styles.authButton, styles.scannerCaptureButton]}
                    onPress={toggleScanning}
                >
                    <Text style={styles.authButtonText}>
                        {isScanning ? 'Atšaukti nuskaitymą' : 'Nuskaityti QR'}
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
