import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RecipesProvider } from './src/context/RecipesContext';
import AgregarRecetaScreen from './src/screens/AgregarRecetaScreen';
import DetalleRecetaScreen from './src/screens/DetalleRecetaScreen';
import EditarRecetaScreen from './src/screens/EditarRecetaScreen';
import InicioScreen from './src/screens/InicioScreen';
import RecetasScreen from './src/screens/RecetasScreen';
import { COLORS } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <RecipesProvider>
        <StatusBar style="dark" />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Inicio"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: COLORS.background },
            }}
          >
            <Stack.Screen name="Inicio" component={InicioScreen} />
            <Stack.Screen name="Recetas" component={RecetasScreen} />
            <Stack.Screen name="AgregarReceta" component={AgregarRecetaScreen} />
            <Stack.Screen name="DetalleReceta" component={DetalleRecetaScreen} />
            <Stack.Screen name="EditarReceta" component={EditarRecetaScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </RecipesProvider>
    </SafeAreaProvider>
  );
}
