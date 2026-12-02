import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaScreen from '../screens/ListaScreen';
import { cores } from '../util/cores';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: cores.principal },
        headerTintColor: cores.branco,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="Lista" component={ListaScreen} options={{ title: 'Meus Gastos' }} />
    </Stack.Navigator>
  );
}
