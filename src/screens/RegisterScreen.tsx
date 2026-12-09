import { useState } from 'react';
import { Text, View, TextInput, TextInputProps, Pressable, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { styles } from '../styles/styles';
import { validateRegistration } from '../validation/validateRegistration';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../services/firebase';

export default function RegisterScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [username, setUsername] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isRegistering, setIsRegistering] = useState(false);

    const usernameInputProps: TextInputProps = {
        style: styles.input,
        value: username,
        onChangeText: setUsername,
        accessibilityLabel: "Vartotojo vardas"
    }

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

    async function handleRegister() {
        const validationError = validateRegistration({
            username,
            email,
            password,
            confirmPassword,
        });

        setError(validationError);

        if (validationError) {
            return;
        }

        setIsRegistering(true);

        try {
            const { user } = await createUserWithEmailAndPassword(
                auth, email.trim(), password,
            );
            try {
                await updateProfile(user, { displayName: username.trim() })
            } catch {
                setError('Paskyra sukurta, bet nepavyko išsaugoti vartotojo vardo.')
                return;
            }
            Alert.alert('Paskyra sukurta');
        } catch {
            setError('Nepavyko sukurti paskyros. Patikrink duomenis ir bandyk dar kartą.');
        } finally {
            setIsRegistering(false);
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
                    <Text style={styles.loginTitle}>Registracija</Text>

                    <Text>Vartotojo vardas</Text>
                    <TextInput {...usernameInputProps} />
                    <Text>El. paštas</Text>
                    <TextInput {...emailInputProps} />
                    <Text>Slaptažodis</Text>
                    <TextInput {...passwordInputProps} />
                    <Text>Patvirtink slaptažodį</Text>
                    <TextInput
                        {...passwordInputProps}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        accessibilityLabel="Patvirtink slaptažodį"
                    />
                    <Pressable
                        accessibilityRole="button"
                        style={styles.authButton}
                        onPress={handleRegister}
                        disabled={isRegistering}
                    >
                        <Text style={styles.authButtonText}>
                            {isRegistering ? 'Registruojama...' : 'Registruotis'}
                        </Text>
                    </Pressable>
                    {error && <Text style={styles.formError}>{error}</Text>}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}