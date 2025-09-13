# Guía de React Native para Principiantes

## Tabla de Contenidos
1. [Componentes Básicos](#componentes-básicos)
2. [Estructura Semántica](#estructura-semántica)
3. [Accesibilidad](#accesibilidad)
4. [Tipos y TypeScript](#tipos-y-typescript)
5. [Navegación](#navegación)
6. [Estilos](#estilos)
7. [Recursos Adicionales](#recursos-adicionales)

---

## Componentes Básicos

### 1. View
- **Qué es**: Contenedor similar a `<div>` en HTML
- **Uso**: Agrupar elementos y aplicar estilos
- **Comparación**:
  
  **React Native (con estilos en línea):**
  ```tsx
  <View style={{ 
    flex: 1, 
    padding: 20,
    backgroundColor: '#f0f0f0'
  }}>
    <Text>Contenido aquí</Text>
  </View>
  ```

  **HTML/CSS equivalente:**
  ```html
  <div style="
    display: flex;
    flex: 1;
    padding: 20px;
    background-color: #f0f0f0;">
    <p>Contenido aquí</p>
  </div>
  ```

  **Diferencias clave:**
  - En React Native usamos `View` en lugar de `div`
  - Los estilos van en un objeto `style` con propiedades en camelCase
  - No hay clases CSS, todo es estilo en línea o con `StyleSheet.create`

### 2. Text
- **Qué es**: Muestra texto (similar a `<p>` o `<span>`)
- **Importante**: Todo el texto debe estar dentro de un componente `<Text>`
- **Comparación**:

  **React Native:**
  ```tsx
  <Text 
    style={{ 
      fontSize: 16, 
      color: '#333',
      fontWeight: 'bold'
    }}
  >
    Hola Mundo
  </Text>
  ```

  **HTML/CSS equivalente:**
  ```html
  <p style="
    font-size: 16px; 
    color: #333;
    font-weight: bold;">
    Hola Mundo
  </p>
  ```

  **Diferencias clave:**
  - Usamos `<Text>` en lugar de etiquetas de texto HTML (`<p>`, `<span>`, etc.)
  - Los estilos de texto usan nombres de propiedades en camelCase
  - No hay soporte para etiquetas HTML dentro del texto

### 3. Otros Componentes Comunes

#### Image
**React Native:**
```tsx
<Image
  source={require('./imagen.jpg')}
  style={{ width: 200, height: 200 }}
  resizeMode="cover"
/>
```

**HTML equivalente:**
```html
<img src="imagen.jpg" style="width: 200px; height: 200px; object-fit: cover;">
```

#### TextInput
**React Native:**
```tsx
<TextInput
  placeholder="Escribe algo..."
  value={texto}
  onChangeText={setTexto}
  style={{
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '100%'
  }}
/>
```

**HTML equivalente:**
```html
<input 
  type="text" 
  placeholder="Escribe algo..."
  value=""
  oninput="setText(this.value)"
  style="
    border: 1px solid #ccc;
    padding: 10px;
    width: 100%;">
```

#### Button
**React Native:**
```tsx
<Button
  title="Presionar"
  onPress={() => console.log('Botón presionado')}
  color="#007AFF"
/>
```

**HTML equivalente:**
```html
<button 
  onclick="console.log('Botón presionado')"
  style="background-color: #007AFF; color: white;">
  Presionar
</button>
```

#### Listas (FlatList)
**React Native:**
```tsx
<FlatList
  data={['Item 1', 'Item 2', 'Item 3']}
  renderItem={({item}) => <Text>{item}</Text>}
  keyExtractor={(item, index) => index.toString()}
/>
```

**HTML/JS equivalente:**
```html
<ul id="miLista"></ul>

<script>
  const items = ['Item 1', 'Item 2', 'Item 3'];
  const lista = document.getElementById('miLista');
  
  items.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = item;
    li.key = index;
    lista.appendChild(li);
  });
</script>
```

**Diferencias clave en los componentes:**
- Los nombres de los componentes están en mayúscula (PascalCase)
- Los estilos son objetos JavaScript, no cadenas CSS
- Los manejadores de eventos usan camelCase (onPress, onChangeText)
- No hay eventos nativos del navegador (como onclick)

---

## Estructura Semántica

### 1. Jerarquía de Componentes
```tsx
<View> {/* Contenedor principal */}
  <View accessibilityRole="header">
    <Text>Mi Aplicación</Text>
  </View>
  
  <View accessibilityRole="main">
    <Text>Contenido principal</Text>
  </View>
  
  <View accessibilityRole="footer">
    <Text>© 2023 Mi App</Text>
  </View>
</View>
```

### 2. Listas
```tsx
<View accessibilityRole="list">
  <View accessibilityRole="listitem">
    <Text>Elemento 1</Text>
  </View>
  <View accessibilityRole="listitem">
    <Text>Elemento 2</Text>
  </View>
</View>
```

---

## Accesibilidad

### 1. Propiedades Básicas
- `accessible={true}`: Hace que el elemento sea accesible
- `accessibilityLabel`: Descripción para lectores de pantalla
- `accessibilityHint`: Instrucciones adicionales
- `accessibilityRole`: Define el tipo de elemento

### 2. Ejemplo de Botón Accesible
```tsx
import { TouchableOpacity } from 'react-native';

<TouchableOpacity
  accessible={true}
  accessibilityRole="button"
  accessibilityLabel="Guardar cambios"
  accessibilityHint="Presiona para guardar los cambios realizados"
  onPress={handleSave}
>
  <Text>Guardar</Text>
</TouchableOpacity>
```

### 3. Formularios Accesibles
```tsx
<View accessibilityRole="form">
  <Text accessibilityRole="text">Nombre:</Text>
  <TextInput
    accessibilityLabel="Campo para ingresar tu nombre"
    placeholder="Escribe tu nombre"
  />
</View>
```

---

## Tipos y TypeScript

### 1. Tipos Básicos
```tsx
// Para props de componentes
interface BotonProps {
  titulo: string;
  onPresionar: () => void;
  deshabilitado?: boolean; // Opcional
}

const MiBoton: React.FC<BotonProps> = ({ titulo, onPresionar, deshabilitado = false }) => (
  <TouchableOpacity 
    onPress={onPresionar}
    disabled={deshabilitado}
  >
    <Text>{titulo}</Text>
  </TouchableOpacity>
);
```

### 2. Hooks con TypeScript
```tsx
import { useState } from 'react';

const Contador = () => {
  const [contador, setContador] = useState<number>(0);
  
  return (
    <View>
      <Text>Contador: {contador}</Text>
      <Button 
        title="Incrementar" 
        onPress={() => setContador(c => c + 1)} 
      />
    </View>
  );
};
```

---

## Navegación

### 1. Navegación Básica
```tsx
import { useNavigation } from '@react-navigation/native';

const MiPantalla = () => {
  const navigation = useNavigation();
  
  return (
    <View>
      <Button
        title="Ir a Detalles"
        onPress={() => navigation.navigate('Detalles')}
      />
    </View>
  );
};
```

### 2. Pasar Parámetros
```tsx
// Navegando con parámetros
navigation.navigate('Perfil', { 
  userId: '123',
  nombre: 'Juan' 
});

// Recibiendo parámetros en la pantalla de destino
const Perfil = ({ route }) => {
  const { userId, nombre } = route.params;
  // ...
};
```

---

## Estilos

### 1. StyleSheet vs Estilos en Línea
```tsx
// Estilo con StyleSheet (recomendado)
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  }
});

// Estilo en línea (evitar en lo posible)
<View style={{ flex: 1, padding: 20 }}>
  <Text style={{ fontSize: 24 }}>Título</Text>
</View>
```

### 2. Flexbox en React Native
- `flex`: Define cómo se distribuye el espacio
- `flexDirection`: 'row' | 'column' (por defecto: 'column')
- `justifyContent`: Alineación en el eje principal
- `alignItems`: Alineación en el eje transversal

---

## Recursos Adicionales

### Documentación Oficial
- [React Native](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript con React](https://www.typescriptlang.org/docs/handbook/react.html)

### Herramientas Útiles
- **Expo**: Para desarrollo rápido
- **React DevTools**: Para depuración
- **ESLint + Prettier**: Para mantener código limpio

### Próximos Pasos
1. Practica creando componentes pequeños
2. Aprende sobre manejo de estado (Context API, Redux)
3. Explora bibliotecas populares (React Query, Formik, etc.)
4. Prueba tu aplicación en diferentes dispositivos

---

¡Feliz codificación! 🚀 Si tienes preguntas, no dudes en consultar la documentación oficial o buscar en la comunidad de React Native.
