import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import InicioScreen from './src/screens/InicioScreen';

// Pantallas disponibles en src/screens/ listas para conectarse con navegación:
// - InicioScreen
// - RecetasScreen
// - AgregarRecetaScreen
// - DetalleRecetaScreen
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <InicioScreen />
    </SafeAreaProvider>
  );
}
