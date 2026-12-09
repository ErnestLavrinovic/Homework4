import { useState } from 'react';
import { Text, View, TextInput, TextInputProps, Pressable } from 'react-native';
import { styles } from '../styles/styles';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';

type Props = NativeStackScreenProps<AuthStackParamList, 'Prisijungimas'>;

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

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

    return (
        <View style={styles.container}>
            <View style={styles.loginForm}>
                <Text style={styles.loginTitle}>Prisijungimas</Text>

                <Text>El. paštas</Text>
                <TextInput {...emailInputProps} />
                <Text>Slaptažodis</Text>
                <TextInput {...passwordInputProps} />


                <Pressable
                    style={styles.authButton}
                    onPress={() => console.log(email)}><Text style={styles.authButtonText}>Prisijungti</Text></Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('Registracija')}
                ><Text style={styles.authLink}>Neturi paskyros? Registruotis</Text></Pressable>
            </View>
        </View>
    )
}