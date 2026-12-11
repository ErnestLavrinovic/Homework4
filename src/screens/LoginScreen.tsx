import { useState } from 'react';
import { Text, View, TextInput, TextInputProps, Pressable, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { styles } from '../styles/styles';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

type Props = NativeStackScreenProps<AuthStackParamList, 'Prisijungimas'>;

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSigningIn, setIsSigningIn] = useState(false);

    const emailInputProps: TextInputProps = {
        style: styles.input,
        value: email,
        onChangeText: setEmail,
        keyboardType: 'email-address',
        autoCapitalize: 'none',
        accessibilityLabel: 'El. paštas'
    }

    const passwordInputProps: TextInputProps = {
        style: styles.input,
        value: password,
        onChangeText: setPassword,
        secureTextEntry: true,
        accessibilityLabel: "Slaptažodis"
    }

    async function handleLogin() {
        const trimmedEmail = email.trim();

        if (!trimmedEmail || !password) {
            setError('Įveskite el. paštą ir slaptažodį');
            return;
        }
        setError(null);
        setIsSigningIn(true);

        try {
            await signInWithEmailAndPassword(auth, trimmedEmail, password);
        } catch {
            setError('Klaida. Patikrinkite prisijungimo duomenis');
        } finally {
            setIsSigningIn(false);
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
                <Text style={styles.loginTitle}>Prisijungimas</Text>

                <Text>El. paštas</Text>
                <TextInput {...emailInputProps} />
                <Text>Slaptažodis</Text>
                <TextInput {...passwordInputProps} />


                <Pressable
                    accessibilityRole='button'
                    style={styles.authButton}
                    onPress={handleLogin}
                    disabled={isSigningIn}
                >
                    <Text style={styles.authButtonText}>
                        {isSigningIn ? 'Jungiamasi...' : 'Prisijungti'}
                    </Text>
                </Pressable>

                {error && <Text style={styles.formError}>{error}</Text>}

                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('Registracija')}
                ><Text style={styles.authLink}>Neturi paskyros? Registruotis</Text></Pressable>
            </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}