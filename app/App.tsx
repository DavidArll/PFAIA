/**
 * App.tsx
 * 
 * Este es el componente raíz de la aplicación React Native.
 * Contiene la configuración inicial y el diseño principal.
 * 
 * This is the root component of the React Native application.
 * It contains the initial setup and main layout.
 */

// Importaciones / Imports
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

/**
 * Componente principal de la aplicación
 * Main application component
 */
export default function App() {
  return (
    // Contenedor principal de la aplicación
    // Main application container
    <View style={styles.container}>
      {/* 
        Texto de bienvenida 
        Welcome text 
      */}
      <Text>Open up App.tsx to start working on your app!</Text>
      
      {/* 
        Barra de estado del dispositivo 
        Device status bar 
      */}
      <StatusBar style="auto" />
    </View>
  );
}

/**
 * Estilos de la aplicación usando StyleSheet
 * Application styles using StyleSheet
 * 
 * En React Native, los estilos se definen con JavaScript objects
 * In React Native, styles are defined using JavaScript objects
 */
const styles = StyleSheet.create({
  /**
   * Contenedor principal
   * Main container
   */
  container: {
    flex: 1,                    // Ocupa todo el espacio disponible / Takes all available space
    backgroundColor: '#fff',    // Fondo blanco / White background
    alignItems: 'center',       // Centrado horizontal / Horizontal centering
    justifyContent: 'center',   // Centrado vertical / Vertical centering
  },
  
  /**
   * Ejemplo de estilo adicional (comentado)
   * Example of additional style (commented out)
   */
  /*
  text: {
    fontSize: 16,
    color: '#333',
  },
  */
});
