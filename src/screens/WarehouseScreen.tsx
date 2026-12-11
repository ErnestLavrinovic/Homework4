import { signOut } from 'firebase/auth';
import { Alert, Pressable, Text, View } from 'react-native';
import { auth } from '../services/firebase';
import { styles } from '../styles/styles';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../App';

type Props = NativeStackScreenProps<AuthStackParamList, 'Sandelis'>;

export default function WarehouseScreen({ navigation }: Props) {
    async function handleSignOut() {
        try {
            await signOut(auth);
        } catch {
            Alert.alert('Nepavyko atsijungti', 'Bandykite dar kartą.');
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.loginForm}>
                <Text style={styles.loginTitle}>Sandėlis</Text>
                <Pressable
                    accessibilityRole='button'
                    style={styles.authButton}
                    onPress={() => navigation.navigate('Skaitytuvas')}
                >
                    <Text style={styles.authButtonText}>Nuskaityti QR</Text>
                </Pressable>
                <Pressable
                    accessibilityRole="button"
                    style={styles.authButton}
                    onPress={handleSignOut}
                >
                    <Text style={styles.authButtonText}>Atsijungti</Text>
                </Pressable>
            </View>
        </View>
    );
}