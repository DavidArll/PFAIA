/**
 * reportes.tsx
 * 
 * Pantalla de reportes financieros de la aplicación.
 * Muestra información y análisis financieros al usuario.
 * 
 * Financial reports screen of the application.
 * Displays financial information and analysis to the user.
 */

// Importaciones / Imports
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

/**
 * Componente de la pantalla de reportes
 * Reports screen component
 */
export default function Reportes() {
  return (
    // Contenedor principal / Main container
    <View style={styles.container}>
      {/* Contenido principal / Main content */}
      <View style={styles.main}>
        {/* Título de la pantalla / Screen title */}
        <Text style={styles.title}>
          Reportes / Reports
        </Text>
        
        {/* Mensaje descriptivo / Descriptive message */}
        <Text style={styles.subtitle}>
          Aquí irán los reportes financieros. /
          Financial reports will be displayed here.
        </Text>
        
        {/* Lista de reportes (ejemplo) / Reports list (example) */}
        <View style={styles.reportList}>
          <Text style={styles.reportItem}>• Resumen de gastos / Expense summary</Text>
          <Text style={styles.reportItem}>• Ingresos mensuales / Monthly income</Text>
          <Text style={styles.reportItem}>• Análisis de inversiones / Investment analysis</Text>
        </View>
        
        {/* Enlace para volver al inicio / Link to return to home */}
        <Link href="/" style={styles.link}>
          ← Volver al Inicio / Back to Home
        </Link>
      </View>
    </View>
  );
}

/**
 * Estilos del componente
 * Component styles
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
    backgroundColor: '#f8f9fa', // Fondo gris claro / Light gray background
  },
  
  /**
   * Contenido principal
   * Main content
   */
  main: {
    flex: 1,                    // Ocupa todo el espacio disponible / Takes all available space
    justifyContent: 'center',    // Centrado vertical / Vertical centering
    maxWidth: 960,              // Ancho máximo / Maximum width
    width: '100%',              // Ancho completo / Full width
    padding: 20,                // Relleno interno / Inner padding
  },
  
  /**
   * Estilo del título
   * Title style
   */
  title: {
    fontSize: 48,               // Tamaño de fuente grande / Large font size
    fontWeight: 'bold',         // Texto en negrita / Bold text
    color: '#2c3e50',          // Color de texto azul oscuro / Dark blue text color
    marginBottom: 24,           // Margen inferior / Bottom margin
    textAlign: 'center',        // Texto centrado / Centered text
  },
  
  /**
   * Estilo del subtítulo
   * Subtitle style
   */
  subtitle: {
    fontSize: 20,               // Tamaño de fuente / Font size
    color: '#7f8c8d',          // Color de texto gris / Gray text color
    marginBottom: 32,           // Margen inferior / Bottom margin
    textAlign: 'center',        // Texto centrado / Centered text
  },
  
  /**
   * Lista de reportes
   * Reports list
   */
  reportList: {
    backgroundColor: 'white',    // Fondo blanco / White background
    borderRadius: 12,           // Bordes redondeados / Rounded corners
    padding: 20,                // Relleno interno / Inner padding
    marginBottom: 32,           // Margen inferior / Bottom margin
    shadowColor: '#000',        // Color de sombra / Shadow color
    shadowOffset: {             // Desplazamiento de sombra / Shadow offset
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,         // Opacidad de sombra / Shadow opacity
    shadowRadius: 4,            // Radio de desenfoque de sombra / Shadow blur radius
    elevation: 3,               // Elevación para Android / Elevation for Android
  },
  
  /**
   * Elemento de la lista de reportes
   * Report list item
   */
  reportItem: {
    fontSize: 16,               // Tamaño de fuente / Font size
    color: '#2c3e50',          // Color de texto / Text color
    marginVertical: 8,          // Margen vertical / Vertical margin
    paddingLeft: 8,             // Relleno izquierdo / Left padding
  },
  
  /**
   * Estilo del enlace
   * Link style
   */
  link: {
    fontSize: 18,               // Tamaño de fuente / Font size
    color: '#3498db',          // Color azul para enlaces / Blue color for links
    textAlign: 'center',        // Texto centrado / Centered text
    marginTop: 20,              // Margen superior / Top margin
    textDecorationLine: 'underline', // Subrayado / Underline
  },
});

/* 
  Notas adicionales / Additional notes:
  - Esta pantalla es accesible en la ruta /reportes
  - Muestra una lista de reportes financieros (actualmente de ejemplo)
  - Incluye un enlace para volver a la pantalla principal
  - Los estilos están optimizados para móvil y web

  - This screen is accessible at the /reportes route
  - Displays a list of financial reports (currently example data)
  - Includes a link to return to the home screen
  - Styles are optimized for both mobile and web
*/
