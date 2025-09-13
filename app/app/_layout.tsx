/**
 * _layout.tsx
 * 
 * Este archivo define la configuración de navegación principal de la aplicación.
 * Utiliza Expo Router para manejar la navegación entre pantallas.
 * 
 * This file defines the main navigation configuration of the application.
 * It uses Expo Router to handle navigation between screens.
 */

// Importar el componente Stack de expo-router
// Import Stack component from expo-router
import { Stack } from "expo-router";

/**
 * Componente Layout
 * 
 * Define la estructura de navegación principal de la aplicación.
 * El componente Stack maneja la navegación en pila (similar al historial del navegador).
 * 
 * Defines the main navigation structure of the application.
 * The Stack component handles stack-based navigation (similar to browser history).
 */
export default function Layout() {
  return (
    /**
     * Stack Navigator
     * 
     * Configuración básica del navegador en pila:
     * - Permite la navegación entre pantallas con transiciones estándar
     * - Mantiene un historial de navegación
     * 
     * Basic stack navigator configuration:
     * - Enables navigation between screens with standard transitions
     * - Maintains navigation history
     */
    <Stack 
      // Opciones adicionales del Stack Navigator pueden ir aquí
      // Additional Stack Navigator options can go here
      // screenOptions={{
      //   headerShown: false,  // Para ocultar la barra de navegación superior / To hide the top navigation bar
      // }}
    />
  );
}

/* 
  Notas adicionales / Additional notes:
  - Este layout es utilizado por Expo Router para manejar la navegación
  - Las pantallas se definen como archivos en el directorio /app
  - La ruta de cada archivo se convierte en la ruta de navegación
    (ej: /app/inicio.tsx → /inicio)

  - This layout is used by Expo Router to handle navigation
  - Screens are defined as files in the /app directory
  - The file path becomes the navigation route
    (e.g., /app/inicio.tsx → /inicio)
*/
