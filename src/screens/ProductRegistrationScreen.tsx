import { useState } from 'react';
import { Text, TextInput, View, KeyboardAvoidingView, Platform, ScrollView, Pressable, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';
import { styles } from '../styles/styles';
import { registerAndReceiveProduct } from '../services/warehouseService';


type Props = NativeStackScreenProps<AuthStackParamList, 'PrekesRegistracija'>;

export default function ProductRegistrationScreen({ route, navigation }: Props) {
    const { code } = route.params;
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    async function handleSave() {
        if (isSaving) return;

        setError(null);
        setIsSaving(true);

        try {
            await registerAndReceiveProduct(code, name, description);
            Alert.alert(
                'Prekė užregistruota',
                'Į sandėlį priimtas 1 vnt.',
                [{ text: 'Gerai', onPress: () => navigation.popTo('Sandelis') }],
                { cancelable: false },
            );
        } catch (error) {
            const message = error instanceof Error ? error.message : '';

            setError(
                message === 'Įvesk prekės pavadinimą ir aprašymą.'
                    || message === 'Šis kodas jau registruotas.'
                    ? message
                    : 'Nepavyko užregistruoti prekės. Bandyk dar kartą.',
            );
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.registerScroll}
            behavior={Platform.OS === 'android' ? 'height' : undefined}
            enabled={Platform.OS === 'android'}
        >
            <ScrollView
                style={styles.registerScroll}
                contentContainerStyle={styles.registerScrollContent}
                automaticallyAdjustKeyboardInsets
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.loginForm}>
                    <Text>Prekės kodas</Text>
                    <Text selectable>{code}</Text>

                    <Text>Pavadinimas</Text>
                    <TextInput
                        accessibilityLabel="Pavadinimas"
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                    />

                    <Text>Aprašymas</Text>
                    <TextInput
                        accessibilityLabel="Aprašymas"
                        style={styles.input}
                        value={description}
                        onChangeText={setDescription}
                        multiline
                    />
                    {error && <Text style={styles.formError}>{error}</Text>}

                    <Pressable
                        accessibilityRole="button"
                        style={styles.authButton}
                        onPress={handleSave}
                        disabled={isSaving}
                    >
                        <Text style={styles.authButtonText}>
                            {isSaving ? 'Registruojama…' : 'Registruoti ir priimti 1 vnt.'}
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}