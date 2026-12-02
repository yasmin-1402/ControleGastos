import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaScreen from '../screens/ListaScreen';
import CadastroScreen from '../screens/CadastroScreen';
import DetalheScreen from '../screens/DetalheScreen';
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
      <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ title: 'Novo gasto' }} />
      <Stack.Screen name="Detalhe" component={DetalheScreen} options={{ title: 'Detalhe do gasto' }} />
    </Stack.Navigator>
  );
}
