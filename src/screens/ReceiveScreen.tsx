import { Text, View, Pressable } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';
import { styles } from '../styles/styles';
import { useEffect, useState } from 'react';
import { findProductByCode, issueExistingProduct, receiveExistingProduct } from '../services/warehouseService';
import type { WarehouseProduct } from '../services/warehouseService';

type Props = NativeStackScreenProps<AuthStackParamList, 'Priemimas'>;

export default function ReceiveScreen({ route, navigation }: Props) {
    const { code } = route.params;

    const [status, setStatus] = useState('Ieškoma prekės…');
    const [product, setProduct] = useState<WarehouseProduct | null>(null);
    const [isNewProduct, setIsNewProduct] = useState(false);
    const [isReceiving, setIsReceiving] = useState(false);
    const [operationError, setOperationError] = useState<string | null>(null);
    const [isIssuing, setIsIssuing] = useState(false);
    const isBusy = isReceiving || isIssuing;

    useEffect(() => {
        let active = true;
        setStatus('Ieškoma prekės…');
        setProduct(null);

        async function checkProduct() { //paieska
            try {
                const foundProduct = await findProductByCode(code);

                if (active) {
                    setProduct(foundProduct);
                    setIsNewProduct(!foundProduct);
                    setStatus(foundProduct ? 'Prekė jau registruota.' : 'Nauja prekė.');
                }
            } catch {
                if (active) {
                    setStatus('Nepavyko patikrinti prekės.');
                }
            }
        }

        void checkProduct();

        return () => {
            active = false;
        };
    }, [code]);

    async function handleReceive() {
        if (!product || isBusy) return;

        setIsReceiving(true);
        setOperationError(null);

        try {
            const quantity = await receiveExistingProduct(code);
            setProduct((current) => current && { ...current, quantity });
        } catch {
            setOperationError('Nepavyko priimti prekės. Bandyk dar kartą.');
        } finally {
            setIsReceiving(false);
        }
    }

    async function handleIssue() {
        if (!product || product.quantity <= 0 || isBusy) return;

        setIsIssuing(true);
        setOperationError(null);

        try {
            const quantity = await issueExistingProduct(code);
            setProduct((current) => current && { ...current, quantity }); //update quantity
        } catch {
            setOperationError('Nepavyko išduoti prekės.');
        } finally {
            setIsIssuing(false);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.loginForm}>
                <Text>Prekes kodas</Text>
                <Text selectable>{code}</Text>
                <Text>{status}</Text>
                {isNewProduct && (
                    <Pressable
                        accessibilityRole="button"
                        style={styles.authButton}
                        onPress={() => navigation.navigate('PrekesRegistracija', { code })} //pereimas i registracijos langa
                    >
                        <Text style={styles.authButtonText}>Registruoti ir priimti</Text>
                    </Pressable>
                )}
                {product && (
                    <>
                        <Text style={styles.loginTitle}>{product.name}</Text>
                        {!!product.description && <Text>{product.description}</Text>}
                        <Text>Likutis: {product.quantity} vnt.</Text>
                        <Pressable
                            accessibilityRole="button"
                            style={styles.authButton}
                            onPress={handleReceive}
                            disabled={isBusy}
                        >
                            <Text style={styles.authButtonText}>
                                {isReceiving ? 'Priimama…' : 'Priimti 1 vnt.'}
                            </Text>
                        </Pressable>
                        <Pressable
                            accessibilityRole="button"
                            style={styles.authButton}
                            onPress={handleIssue}
                            disabled={isBusy || product.quantity <= 0} //salyga
                        >
                            <Text style={styles.authButtonText}>
                                {isIssuing ? 'Išduodama…' : 'Išduoti 1 vnt.'}
                            </Text>
                        </Pressable>
                        {operationError && <Text style={styles.formError}>{operationError}</Text>}
                    </>
                )}
            </View>
        </View>
    );
}
