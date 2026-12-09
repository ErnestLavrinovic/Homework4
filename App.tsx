import {NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';

export type AuthStackParamList = {
  Prisijungimas: undefined;
  Registracija: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Prisijungimas" component={LoginScreen} />
        <Stack.Screen name="Registracija" component={RegisterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

