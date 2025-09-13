/**
 * index.tsx
 * 
 * Pantalla principal de la aplicación.
 * Muestra un mensaje de bienvenida y un enlace a la pantalla de reportes.
 * 
 * Main application screen.
 * Displays a welcome message and a link to the reports screen.
 */

// Importaciones / Imports
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

/**
 * Componente de la página principal
 * Main page component
 */
export default function Page() {
  return (
    // Contenedor principal / Main container
    <View style={styles.container}>
      {/* Contenido principal / Main content */}
      <View style={styles.main}>
        {/* Título principal / Main title */}
        <Text style={styles.title}>
          Hola Mundo / Hello World
        </Text>
        
        {/* Subtítulo / Subtitle */}
        <Text style={styles.subtitle}>
          Esta es la primera página de tu aplicación. /
          This is the first page of your application.
        </Text>
        
        {/* Enlace a la pantalla de reportes / Link to reports screen */}
        <Link href="/reportes" style={styles.link}>
          Ir a Reportes / Go to Reports
        </Link>
      </View>
    </View>
  );
}

/**
 * Estilos del componente
 * Component styles
 * 
 * En React Native, los estilos no son CSS sino objetos JavaScript.
 * No hay herencia de estilos como en CSS tradicional.
 * 
 * In React Native, styles are not CSS but JavaScript objects.
 * There's no style inheritance like in traditional CSS.
 */
const styles = StyleSheet.create({
  /**
   * Contenedor principal
   * Main container
   */
  container: {
    flex: 1,                    // Ocupa todo el espacio disponible / Takes all available space
    alignItems: 'center',       // Centrado horizontal / Horizontal centering
    padding: 24,                // Relleno de 24 unidades / 24 units of padding
  },
  
  /**
   * Contenido principal
   * Main content
   */
  main: {
    flex: 1,                    // Ocupa todo el espacio disponible / Takes all available space
    justifyContent: 'center',    // Centrado vertical / Vertical centering
    maxWidth: 960,              // Ancho máximo / Maximum width
    marginHorizontal: 'auto',    // Centrado horizontal automático / Auto horizontal margin
  },
  
  /**
   * Estilo del título
   * Title style
   */
  title: {
    fontSize: 64,               // Tamaño de fuente grande / Large font size
    fontWeight: 'bold',         // Texto en negrita / Bold text
    textAlign: 'center',        // Texto centrado / Centered text
    marginBottom: 16,           // Margen inferior / Bottom margin
  },
  
  /**
   * Estilo del subtítulo
   * Subtitle style
   */
  subtitle: {
    fontSize: 24,               // Tamaño de fuente mediano / Medium font size
    color: '#38434D',           // Color de texto gris oscuro / Dark gray text color
    textAlign: 'center',        // Texto centrado / Centered text
    marginBottom: 32,           // Margen inferior más grande / Larger bottom margin
  },
  
  /**
   * Estilo del enlace
   * Link style
   */
  link: {
    fontSize: 20,               // Tamaño de fuente / Font size
    marginVertical: 10,         // Margen vertical / Vertical margin
    color: '#2E78B7',          // Color azul para enlaces / Blue color for links
    textAlign: 'center',        // Texto centrado / Centered text
    textDecorationLine: 'underline', // Subrayado para indicar que es un enlace / Underline to indicate it's a link
  },
});

/* 
  Notas adicionales / Additional notes:
  - Este componente es una pantalla que se muestra en la ruta raíz (/)
  - Utiliza componentes básicos de React Native: View, Text
  - El componente Link de expo-router permite la navegación entre pantallas
  - Los estilos están definidos con StyleSheet para mejor rendimiento

  - This component is a screen displayed at the root route (/)
  - It uses basic React Native components: View, Text
  - The Link component from expo-router enables navigation between screens
  - Styles are defined with StyleSheet for better performance
*/
