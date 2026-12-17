import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import WarehouseScreen from './src/screens/WarehouseScreen';
import { auth } from './src/services/firebase';
import { styles } from './src/styles/styles';
import ScannerScreen from './src/screens/ScannerScreen';
import ReceiveScreen from './src/screens/ReceiveScreen';
import ProductRegistrationScreen from './src/screens/ProductRegistrationScreen';

export type AuthStackParamList = {
  Prisijungimas: undefined;
  Registracija: undefined;
  Sandelis: undefined;
  Skaitytuvas: undefined;
  Priemimas: { code: string }
  PrekesRegistracija: { code: string }
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function App() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) {
    return (
      <View style={styles.container}>
        <ActivityIndicator accessibilityLabel="Tikrinama prisijungimo busena" />
      </View>
    )
  }


  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen
              name="Sandelis"
              component={WarehouseScreen} />
            <Stack.Screen
              name="Skaitytuvas"
              component={ScannerScreen} />
            <Stack.Screen
              name="Priemimas"
              component={ReceiveScreen}
              options={{ title: 'Prekės priėmimas' }} />
            <Stack.Screen
              name="PrekesRegistracija"
              component={ProductRegistrationScreen}
              options={{ title: 'Nauja prekė' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Prisijungimas"
              component={LoginScreen} />
            <Stack.Screen
              name="Registracija"
              component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

