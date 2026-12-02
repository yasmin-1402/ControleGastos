import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { GastosProvider } from './context/GastosContext';
import AppStack from './navigation/AppStack';

export default function App() {
  return (
    <GastosProvider>
      <NavigationContainer>
        <AppStack />
        <StatusBar style="light" />
      </NavigationContainer>
    </GastosProvider>
  );
}
