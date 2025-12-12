import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import * as Font from 'expo-font';
import AppNavigator from './src/navigation/AppNavigator'; // Importamos el navegador principal

// Esta función carga las fuentes personalizadas que usará la app.
const fetchFonts = () => {
  return Font.loadAsync({
    // El nombre 'Anton-Regular' es el que usarás en tus estilos.
    // La ruta debe ser correcta según tu estructura de carpetas.
    'Anton-Regular': require('./assets/fonts/Anton-Regular.ttf'),
  });
};

export default function App() {
  // Estado para saber si las fuentes ya se han cargado.
  const [fontLoaded, setFontLoaded] = useState(false);

  // useEffect se ejecuta una vez cuando el componente se monta.
  useEffect(() => {
    async function loadResources() {
      try {
        await fetchFonts();
      } catch (e) {
        console.warn(e);
      } finally {
        setFontLoaded(true);
      }
    }

    loadResources();
  }, []);

  // Mientras las fuentes no se hayan cargado, no mostramos nada.
  // (Aquí se podría poner una pantalla de carga o "Splash Screen").
  if (!fontLoaded) {
    return null;
  }

  // Una vez cargadas las fuentes, se muestra la app completa.
  // NavigationContainer envuelve toda la navegación.
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}