# Guía de Backend para Principiantes (Explicación Detallada)

## 🎯 Introducción
¡Bienvenido al mundo del desarrollo backend! Esta guía te explicará cada concepto como si estuvieras empezando desde cero, con ejemplos comparativos entre diferentes tecnologías.

### ¿Qué es un backend?
El backend es la parte del software que se ejecuta en el servidor, maneja la lógica de negocio, accede a bases de datos y se comunica con el frontend (como tu aplicación React Native).

## Tabla de Contenidos
1. [Introducción a FastAPI](#introducción-a-fastapi)
2. [Configuración Básica](#configuración-básica)
3. [Manejo de Rutas](#manejo-de-rutas)
4. [Manejo de Datos](#manejo-de-datos)
5. [Middleware y CORS](#middleware-y-cors)
6. [Autenticación](#autenticación)
7. [Bases de Datos](#bases-de-datos)
8. [Pruebas](#pruebas)
9. [Despliegue](#despliegue)

---

## Introducción a FastAPI

### ¿Qué es FastAPI?
FastAPI es un framework web moderno y rápido (alto rendimiento) para construir APIs con Python 3.7+ basado en las anotaciones de tipo estándar de Python.

**Comparación con otros frameworks:**

| Característica      | FastAPI (Python) | Express.js (Node.js) | Laravel (PHP) |
|---------------------|------------------|----------------------|---------------|
| Lenguaje           | Python           | JavaScript           | PHP           |
| Tipado             | Estático         | Dinámico             | Dinámico      |
| Rendimiento        | Muy rápido       | Rápido               | Moderado      |
| Documentación      | Automática       | Manual               | Manual        |
| Curva de aprendizaje | Media           | Baja                 | Media         |

---

## 🔧 Configuración Básica Explicada

### Python (FastAPI)
```python
# Importamos la clase FastAPI que nos permite crear una aplicación web
from fastapi import FastAPI

# Creamos una instancia de la aplicación FastAPI
# Los parámetros son metadatos para la documentación automática
app = FastAPI(
    title="Mi API",           # Título de la API
    description="API de ejemplo con FastAPI",  # Descripción
    version="1.0.0"           # Versión de la API
)

# Decorador que define una ruta GET en la raíz '/'
# async indica que la función es asíncrona (puede esperar operaciones)
@app.get("/")
async def root():
    # Retorna un diccionario que se convierte automáticamente a JSON
    return {"message": "¡Hola Mundo!"}
```

**Explicación detallada:**
1. `from fastapi import FastAPI`: Importa la clase principal de FastAPI.
2. `app = FastAPI()`: Crea una instancia de la aplicación web.
3. `@app.get("/")`: Decorador que define qué función maneja las peticiones GET a la ruta "/".
4. `async def root()`: Define una función asíncrona llamada `root`.
5. `return {"message": ...}`: Devuelve un objeto JSON con un mensaje.

**¿Por qué async/await?**
- Permite manejar múltiples peticiones simultáneamente sin bloquear el servidor.
- Especialmente útil para operaciones de E/S como consultas a bases de datos.

### JavaScript (Express.js) con TypeScript
```typescript
// Importamos express y definimos tipos para TypeScript
import express, { Request, Response } from 'express';

// Creamos una instancia de la aplicación
export const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Definimos una interfaz para tipar la respuesta
interface ApiResponse {
  message: string;
}

// Ruta GET en la raíz '/'
app.get<{}, ApiResponse>('/', (req: Request, res: Response<ApiResponse>) => {
  // Enviamos una respuesta JSON
  res.json({ message: '¡Hola Mundo desde TypeScript!' });
});

// Iniciamos el servidor
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
  });
}
```

**Explicación detallada:**
1. `import express from 'express'`: Importa el framework Express.
2. `const app = express()`: Crea una instancia de la aplicación.
3. `app.use(express.json())`: Middleware para procesar JSON en las peticiones.
4. `app.get('/')`: Define un manejador para peticiones GET a la ruta "/".
5. `(req, res) => { ... }`: Función callback que se ejecuta cuando se recibe una petición.
6. `res.json()`: Envía una respuesta en formato JSON.

### PHP (Laravel)
```php
// routes/api.php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Aquí es donde puedes registrar las rutas de la API para tu aplicación.
| Estas rutas son cargadas por RouteServiceProvider dentro de un grupo que
| se le asigna el grupo de middleware "api".
|
*/

// Ruta GET en la raíz '/api' (Laravel añade automáticamente el prefijo '/api')
Route::get('/', function (Request $request) {
    // Retorna una respuesta JSON
    return response()->json([
        'message' => '¡Hola Mundo desde Laravel!',
        'version' => '1.0.0'
    ]);
});
```

**Explicación detallada:**
1. `use ...`: Importa las clases necesarias.
2. `Route::get('/')`: Define una ruta GET.
3. `function (Request $request)`: Función anónima que maneja la petición.
4. `response()->json()`: Crea una respuesta JSON.

### Comparación de Conceptos Clave

| Concepto          | FastAPI (Python)       | Express.js (JS/TS)     | Laravel (PHP)         |
|-------------------|------------------------|------------------------|-----------------------|
| **Framework**     | FastAPI                | Express.js             | Laravel              |
| **Lenguaje**      | Python                 | JavaScript/TypeScript  | PHP                  |
| **Tipado**        | Estático (con tipos)   | Dinámico/Estático (TS) | Dinámico             |
| **Rutas**         | Decoradores (@app.get) | app.get()              | Route::get()         |
| **Respuesta JSON**| return dict            | res.json()             | response()->json()   |
| **Asincronía**    | async/await nativo     | async/await o callbacks| No nativo (usar jobs)|

### ¿Qué está pasando cuando haces una petición?

1. **Cliente** → Hace una petición GET a `http://tuservidor.com/`
2. **Servidor** → Recibe la petición y la enruta a la función correspondiente
3. **Backend** → Ejecuta la lógica de la ruta
4. **Respuesta** → Devuelve los datos en formato JSON
5. **Cliente** → Recibe y procesa la respuesta

### TypeScript en el Backend

TypeScript añade tipos estáticos a JavaScript, lo que ayuda a detectar errores durante el desarrollo. En el ejemplo de Express con TypeScript:

```typescript
// Definimos una interfaz para la respuesta
interface User {
  id: number;
  name: string;
  email: string;
}

// Ruta con tipado fuerte
app.get<{ id: string }, User>('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  // TypeScript sabe que `user` debe coincidir con la interfaz User
  const user: User = {
    id: userId,
    name: 'Juan Pérez',
    email: 'juan@example.com'
  };
  res.json(user);
});
```

**Ventajas de TypeScript en el backend:**
- Mejor autocompletado en el editor
- Detección temprana de errores
- Documentación automática
- Refactorización más segura

### JavaScript (Express.js)
```javascript
// server.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json({ message: '¡Hola Mundo!' });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
```

### PHP (Laravel)
```php
// routes/api.php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json(['message' => '¡Hola Mundo!']);
});
```

---

## Manejo de Rutas

### Parámetros de Ruta

**Python (FastAPI):**
```python
@app.get("/items/{item_id}")
async def read_item(item_id: int):
    return {"item_id": item_id}
```

**JavaScript (Express.js):**
```javascript
app.get('/items/:itemId', (req, res) => {
  const itemId = parseInt(req.params.itemId);
  res.json({ item_id: itemId });
});
```

**PHP (Laravel):**
```php
Route::get('/items/{id}', function ($id) {
    return response()->json(['item_id' => (int)$id]);
});
```

### Parámetros de Consulta

**Python (FastAPI):**
```python
from typing import Optional

@app.get("/items/")
async def read_items(skip: int = 0, limit: int = 10):
    return {"skip": skip, "limit": limit}
```

**JavaScript (Express.js):**
```javascript
app.get('/items', (req, res) => {
  const skip = parseInt(req.query.skip) || 0;
  const limit = parseInt(req.query.limit) || 10;
  res.json({ skip, limit });
});
```

**PHP (Laravel):**
```php
Route::get('/items', function (Request $request) {
    $skip = $request->query('skip', 0);
    $limit = $request->query('limit', 10);
    return response()->json([
        'skip' => (int)$skip,
        'limit' => (int)$limit
    ]);
});
```

---

## Manejo de Datos

### Cuerpo de la Solicitud (POST)

**Python (FastAPI):**
```python
from pydantic import BaseModel

class Item(BaseModel):
    name: str
    description: str = None
    price: float
    tax: float = None

@app.post("/items/")
async def create_item(item: Item):
    return item
```

**JavaScript (Express.js):**
```javascript
const express = require('express');
const app = express();
app.use(express.json());

app.post('/items', (req, res) => {
  const { name, description, price, tax } = req.body;
  res.json({ name, description, price, tax });
});
```

**PHP (Laravel):**
```php
use App\Models\Item;

Route::post('/items', function (Request $request) {
    $validated = $request->validate([
        'name' => 'required|string',
        'description' => 'nullable|string',
        'price' => 'required|numeric',
        'tax' => 'nullable|numeric'
    ]);
    
    $item = Item::create($validated);
    return response()->json($item);
});
```

---

## Middleware y CORS

### Configuración de CORS

**Python (FastAPI):**
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En producción, especifica los orígenes permitidos
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**JavaScript (Express.js):**
```javascript
const cors = require('cors');
app.use(cors({
    origin: '*',  // En producción, especifica los orígenes permitidos
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
```

**PHP (Laravel):**
```php
// En app/Http/Middleware/Cors.php
public function handle($request, Closure $next)
{
    return $next($request)
        ->header('Access-Control-Allow-Origin', '*')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}
```

---

## 🔐 Autenticación con JWT (JSON Web Tokens)

JWT es un estándar para autenticación que permite transmitir información entre partes de forma segura. Un token JWT consta de tres partes: encabezado (header), carga útil (payload) y firma.

### Python (FastAPI)
```python
# Importamos las bibliotecas necesarias
from jose import JWTError, jwt
from datetime import datetime, timedelta

# Configuración de seguridad (¡en producción usa variables de entorno!)
SECRET_KEY = "tu_clave_secreta_aquí"  # Debe ser secreta y compleja
ALGORITHM = "HS256"  # Algoritmo de encriptación
TOKEN_EXPIRATION = 30  # minutos

def create_access_token(data: dict):
    """
    Crea un token JWT con los datos del usuario.
    
    Args:
        data (dict): Datos del usuario a incluir en el token
        
    Returns:
        str: Token JWT firmado
    """
    # Hacemos una copia de los datos para no modificar el original
    to_encode = data.copy()
    
    # Establecemos la fecha de expiración
    expire = datetime.utcnow() + timedelta(minutes=TOKEN_EXPIRATION)
    to_encode.update({"exp": expire})
    
    # Generamos el token firmado
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt
```

### JavaScript (Express.js)
```javascript
// Importamos la biblioteca jsonwebtoken
const jwt = require('jsonwebtoken');

// Clave secreta para firmar los tokens (¡usa variables de entorno en producción!)
const SECRET_KEY = 'tu_clave_secreta_aquí';

/**
 * Crea un token JWT para el usuario
 * @param {Object} user - Objeto con los datos del usuario
 * @returns {string} Token JWT firmado
 */
function createToken(user) {
    // jwt.sign(payload, secret, opciones)
    return jwt.sign(
        { 
            id: user.id, 
            email: user.email 
        },
        SECRET_KEY,
        { 
            expiresIn: '30m',  // El token expira en 30 minutos
            issuer: 'tu_aplicacion'  // Quién emite el token
        }
    );
}
```

### PHP (Laravel)
```php
// Importamos la clase JWT
use Firebase\JWT\JWT;

/**
 * Genera un token JWT para el usuario
 * 
 * @param  mixed  $user  Instancia del modelo de usuario
 * @return string  Token JWT codificado
 */
function createToken($user) {
    // Configuración del payload del token
    $payload = [
        'iss' => "tu_aplicacion",  // Emisor del token
        'sub' => $user->id,        // Sujeto del token (ID del usuario)
        'iat' => time(),           // Fecha de emisión (issued at)
        'exp' => time() + 60*30,   // Fecha de expiración (30 minutos)
        'user' => [                // Datos adicionales del usuario
            'id' => $user->id,
            'email' => $user->email
        ]
    ];
    
    // Codificamos el token usando la clave secreta de la aplicación
    // (usando la variable de entorno JWT_SECRET del archivo .env)
    return JWT::encode($payload, env('JWT_SECRET'));
}
```

### Comparativa de Implementación JWT

| Característica            | FastAPI (Python)          | Express.js (JavaScript)    | Laravel (PHP)             |
|---------------------------|---------------------------|----------------------------|---------------------------|
| **Biblioteca**           | python-jose               | jsonwebtoken               | firebase/php-jwt         |
| **Firma del token**      | HS256 (configurable)      | HS256 (configurable)       | HS256 (configurable)      |
| **Manejo de expiración** | datetime + timedelta      | Cadena (ej: '30m', '1h')   | Timestamp Unix            |
| **Datos del usuario**    | Cualquier diccionario     | Objeto JavaScript          | Array asociativo          |
| **Recomendado para**     | APIs rápidas y asíncronas | Aplicaciones Node.js        | Aplicaciones PHP modernas |

### Flujo de Autenticación Típico
1. **Login**: El usuario envía credenciales (email/contraseña)
2. **Verificación**: El servidor valida las credenciales
3. **Generación de token**: Se crea un JWT con los datos del usuario
4. **Respuesta**: El token se envía al cliente
5. **Uso**: El cliente envía el token en el encabezado `Authorization: Bearer <token>`
6. **Validación**: El servidor verifica el token en cada petición protegida

### Buenas Prácticas de Seguridad
- **Nunca** expongas tu clave secreta en el código
- Usa HTTPS para todas las comunicaciones
- Establece tiempos de expiración cortos para los tokens
- Implementa renovación de tokens (refresh tokens) para mejor UX
- Almacena los tokens de forma segura en el cliente (cookies httpOnly + Secure)

---

## 🗃️ Bases de Datos

La conexión a bases de datos es fundamental en cualquier aplicación backend. Aquí te mostramos cómo conectarte a una base de datos en cada uno de nuestros frameworks objetivo.

### Python (FastAPI con SQLAlchemy)
```python
# Importamos las clases necesarias de SQLAlchemy
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Configuración de la conexión a la base de datos
# Formato: dialecto+driver://usuario:contraseña@host:puerto/base_de_datos
# Ejemplo para SQLite (archivo local)
SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"
# Ejemplo para PostgreSQL:
# SQLALCHEMY_DATABASE_URL = "postgresql://usuario:contraseña@localhost:5432/mi_bd"

# Creamos el motor de SQLAlchemy
# - echo=True muestra las consultas SQL en consola (útil para desarrollo)
# - connect_args solo necesario para SQLite
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False}  # Solo para SQLite
)

# SessionLocal será la clase que usaremos para crear sesiones de base de datos
# - autocommit=False: No guarda automáticamente los cambios
# - autoflush=False: No actualiza automáticamente los objetos en la sesión
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base será la clase base para nuestros modelos
Base = declarative_base()
```

**Ventajas de SQLAlchemy:**
- ORM potente y flexible
- Soporte para múltiples bases de datos
- Sistema de migraciones integrado (con Alembic)
- Permite tanto consultas ORM como SQL puro

### JavaScript (Express.js con Sequelize)
```javascript
// Importamos Sequelize
const { Sequelize } = require('sequelize');

// Configuración de la conexión
const sequelize = new Sequelize(
    process.env.DB_NAME || 'mi_base_de_datos',  // Nombre de la base de datos
    process.env.DB_USER || 'usuario',           // Usuario
    process.env.DB_PASS || 'contraseña',        // Contraseña
    {
        host: process.env.DB_HOST || 'localhost',  // Host de la base de datos
        dialect: 'mysql',  // Puede ser 'mysql', 'postgres', 'sqlite', 'mssql'
        logging: false,    // Desactiva el logging de consultas SQL
        
        // Configuración del pool de conexiones
        pool: {
            max: 5,        // Máximo número de conexiones
            min: 0,        // Mínimo número de conexiones
            acquire: 30000, // Tiempo máximo (ms) para adquirir conexión
            idle: 10000    // Tiempo máximo (ms) que una conexión puede estar inactiva
        },
        
        // Solo para SQLite
        storage: 'database.sqlite'  // Ruta al archivo de base de datos
    }
);

// Ejemplo de exportación para usar en otros archivos
module.exports = sequelize;
```

**Características de Sequelize:**
- Promesas nativas (async/await)
- Validaciones y hooks
- Asociaciones entre modelos
- Transacciones
- Soporte para migraciones

### PHP (Laravel con Eloquent ORM)
```php
// Configuración en .env (archivo de entorno)
DB_CONNECTION=mysql       // Tipo de base de datos (mysql, pgsql, sqlite, sqlsrv)
DB_HOST=127.0.0.1         // Host de la base de datos
DB_PORT=3306              // Puerto (3306 para MySQL, 5432 para PostgreSQL)
DB_DATABASE=mi_base_datos // Nombre de la base de datos
DB_USERNAME=usuario       // Usuario de la base de datos
DB_PASSWORD=contraseña    // Contraseña del usuario

// Uso en un controlador o modelo
use Illuminate\Support\Facades\DB;

// Consulta con el constructor de consultas (Query Builder)
$users = DB::table('users')
            ->where('active', 1)
            ->orderBy('name')
            ->get();

// O con Eloquent ORM (usando un modelo)
use App\Models\User;

// Obtener todos los usuarios
$users = User::all();

// Obtener usuario por ID
$user = User::find(1);

// Crear un nuevo usuario
$user = User::create([
    'name' => 'Juan Pérez',
    'email' => 'juan@example.com',
    'password' => bcrypt('secreto')
]);
```

**Ventajas de Eloquent ORM:**
- Sintaxis fluida y expresiva
- Relaciones entre modelos
- Eventos y observadores
- Sistema de migraciones
- Mutadores y accesores
- Soft deletes

### Comparativa de ORMs

| Característica         | SQLAlchemy (Python)      | Sequelize (JavaScript)    | Eloquent (PHP)           |
|------------------------|--------------------------|---------------------------|---------------------------|
| **Tipo**              | ORM completo             | ORM para Node.js          | ORM de Laravel            |
| **Bases de datos**    | Múltiples (SQL)          | Múltiples (SQL)           | Múltiples (SQL)           |
| **Migraciones**       | Con Alembic              | Con Sequelize CLI         | Con Artisan (Laravel)     |
| **Relaciones**        | Soportadas               | Soportadas                | Muy potentes              |
| **Rendimiento**       | Alto                     | Bueno                     | Bueno                     |
| **Curva de aprendizaje** | Media-alta             | Media                     | Baja-media                |
| **Documentación**     | Excelente                | Buena                     | Excelente                 |

### Buenas Prácticas

1. **Variables de entorno**: Nunca incluyas credenciales directamente en el código.
2. **Pool de conexiones**: Configura un tamaño adecuado según tu aplicación.
3. **Manejo de errores**: Implementa try-catch para manejar errores de conexión.
4. **Transacciones**: Usa transacciones para operaciones múltiples.
5. **Migraciones**: Mantén un control de versiones de tu esquema de base de datos.
6. **Índices**: Añade índices a las columnas de búsqueda frecuente.
7. **Seguridad**: Usa consultas preparadas para prevenir inyección SQL.

### Ejemplo de modelo en cada tecnología

**Python (SQLAlchemy):**
```python
from sqlalchemy import Column, Integer, String
from .database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
```

**JavaScript (Sequelize):**
```javascript
const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class User extends Model {}

User.init({
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    hashedPassword: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fullName: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'user'
});

module.exports = User;
```

**PHP (Eloquent):**
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    // Nombre de la tabla (opcional si sigue la convención)
    protected $table = 'users';
    
    // Campos asignables masivamente
    protected $fillable = [
        'name', 'email', 'password'
    ];
    
    // Campos ocultos en las respuestas JSON
    protected $hidden = [
        'password', 'remember_token',
    ];
    
    // Conversión de tipos
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];
}
```

---

## 🧪 Pruebas Automatizadas

Las pruebas son esenciales para asegurar que tu aplicación funcione correctamente. Aquí te mostramos cómo implementar pruebas en cada tecnología.

### Python (pytest)
```python
# test_main.py
import pytest
from fastapi.testclient import TestClient
from main import app  # Importa tu aplicación FastAPI

# Fixture para el cliente de prueba
@pytest.fixture
def client():
    # Crea un cliente de prueba para la aplicación
    with TestClient(app) as test_client:
        yield test_client

def test_read_main(client):
    """
    Prueba que la ruta raíz devuelve el mensaje correcto.
    """
    # Realiza una petición GET a la ruta raíz
    response = client.get("/")
    
    # Verifica el código de estado HTTP
    assert response.status_code == 200
    
    # Verifica el contenido de la respuesta
    assert response.json() == {"message": "¡Hola Mundo!"}

def test_crear_item(client):
    """
    Prueba la creación de un nuevo ítem.
    """
    # Datos de prueba
    item_data = {
        "name": "Ejemplo",
        "description": "Un ítem de prueba",
        "price": 9.99,
        "tax": 1.80
    }
    
    # Envía una petición POST
    response = client.post("/items/", json=item_data)
    
    # Verificaciones
    assert response.status_code == 200
    response_data = response.json()
    assert response_data["name"] == item_data["name"]
    assert "id" in response_data  # Verifica que se generó un ID
```

**Características de pytest:**
- Sintaxis simple y legible
- Fixtures para configuración reutilizable
- Múltiples aserciones por prueba
- Plugins para cobertura de código y más

### JavaScript (Jest + SuperTest)
```javascript
// test/app.test.js
const request = require('supertest');
const app = require('../app');
const { User } = require('../models');

// Limpiar la base de datos antes de cada prueba
beforeEach(async () => {
  await User.destroy({ where: {}, truncate: true });
});

describe('Pruebas de la API', () => {
  describe('GET /', () => {
    it('debe responder con un mensaje de bienvenida', async () => {
      // Arrange & Act
      const response = await request(app).get('/');
      
      // Assert
      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toMatch(/hola mundo/i);
    });
  });

  describe('POST /users', () => {
    it('debe crear un nuevo usuario', async () => {
      // Arrange
      const userData = {
        name: 'Juan Pérez',
        email: 'juan@example.com',
        password: 'contraseñaSegura123'
      };

      // Act
      const response = await request(app)
        .post('/users')
        .send(userData);
      
      // Assert
      expect(response.statusCode).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(userData.name);
      expect(response.body).not.toHaveProperty('password'); // No debe devolver la contraseña
    });
  });
});
```

**Características de Jest + SuperTest:**
- Configuración sencilla
- Soporte para pruebas asíncronas
- Mocks y espías integrados
- Colector de cobertura incluido

### PHP (PHPUnit + Laravel)
```php
<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    // Reinicia la base de datos después de cada prueba
    use RefreshDatabase;

    /**
     * Prueba que la ruta raíz devuelva un mensaje de éxito.
     *
     * @return void
     */
    public function test_root_route()
    {
        $response = $this->get('/');
        
        $response->assertStatus(200);
        $response->assertJson([
            'message' => '¡Hola Mundo!',
        ]);
    }

    /**
     * Prueba la creación de un nuevo usuario.
     *
     * @return void
     */
    public function test_create_user()
    {
        // Datos de prueba
        $userData = [
            'name' => 'María García',
            'email' => 'maria@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        // Envía la petición POST
        $response = $this->postJson('/api/register', $userData);

        // Verificaciones
        $response->assertStatus(201)
                 ->assertJsonStructure([
                     'user' => [
                         'id',
                         'name',
                         'email',
                         'created_at',
                         'updated_at'
                     ],
                     'access_token'
                 ]);

        // Verifica que el usuario existe en la base de datos
        $this->assertDatabaseHas('users', [
            'email' => 'maria@example.com',
            'name' => 'María García'
        ]);
    }
}
```

**Características de PHPUnit en Laravel:**
- Integración profunda con Laravel
- Fábricas de modelos para datos de prueba
- Pruebas de base de datos con transacciones
- Aserciones específicas para APIs JSON

### Comparativa de Frameworks de Pruebas

| Característica               | pytest (Python)          | Jest (JavaScript)         | PHPUnit (PHP)             |
|------------------------------|--------------------------|---------------------------|---------------------------|
| **Instalación**             | `pip install pytest`     | `npm install --save-dev jest` | Incluido en Laravel      |
| **Ejecución**               | `pytest`                 | `npm test`                | `php artisan test`        |
| **Asincronía**              | async/await             | async/await              | No nativo                |
| **Mocks**                   | `unittest.mock`          | `jest.fn()`, `jest.mock()`| `Mockery` o `PHPUnit Mock`|
| **Fixtures**                | `@pytest.fixture`        | `beforeEach`, `beforeAll` | `setUp()`, `setUpBeforeClass()` |
| **Cobertura de código**     | `pytest-cov`             | `--coverage`              | `--coverage` (Xdebug)    |
| **Velocidad**               | Muy rápido              | Rápido                   | Moderado                 |

### Buenas Prácticas para Pruebas

1. **Pruebas Aisladas**: Cada prueba debe ser independiente de las demás.
2. **Nombres Descriptivos**: Usa nombres que describan claramente lo que prueba cada caso.
3. **AAA Pattern**: Organiza tus pruebas en tres partes: Arrange, Act, Assert.
4. **Pruebas de Error**: No solo pruebes el éxito, prueba también los casos de error.
5. **Mocking**: Usa mocks para dependencias externas como APIs o servicios.
6. **Fixtures**: Reutiliza la configuración común entre pruebas.
7. **Pruebas de Integración**: Además de las unitarias, prueba flujos completos.

### Ejecutando las Pruebas

**Python (pytest):**
```bash
# Ejecutar todas las pruebas
pytest

# Mostrar cobertura
pytest --cov=.

# Ejecutar pruebas con más detalle
pytest -v
```

**JavaScript (Jest):**
```bash
# Ejecutar pruebas
npm test

# Ejecutar con cobertura
npm test -- --coverage

# Modo observación (watch mode)
npm test -- --watch
```

**PHP (PHPUnit):**
```bash
# Ejecutar pruebas
php artisan test

# Ejecutar pruebas específicas
php artisan test --filter=test_create_user

# Con cobertura de código (requiere Xdebug)
php artisan test --coverage-html=coverage
```

---

## Despliegue

### Despliegue en Producción

**Python (FastAPI con uvicorn):**
```bash
# Instalar dependencias
pip install -r requirements.txt

# Ejecutar con uvicorn
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Para producción (con Gunicorn)
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

**JavaScript (Node.js con PM2):**
```bash
# Instalar dependencias
npm install

# Iniciar la aplicación
npm start

# Con PM2 para producción
npm install -g pm2
pm2 start server.js
```

**PHP (Laravel con Nginx/Apache):**
```bash
# Instalar dependencias
composer install --optimize-autoloader --no-dev

# Generar clave de aplicación
php artisan key:generate

# Optimizar rutas y caché
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Configurar permisos
chown -R www-data:www-data /ruta/a/tu/aplicacion
chmod -R 775 storage bootstrap/cache
```

---

## Recursos Adicionales

### Documentación Oficial
- [FastAPI](https://fastapi.tiangolo.com/)
- [Express.js](https://expressjs.com/)
- [Laravel](https://laravel.com/)

### Herramientas Recomendadas
- **Postman/Insomnia**: Para probar APIs
- **Docker**: Para contenedores
- **Git**: Control de versiones
- **Swagger/OpenAPI**: Documentación de APIs

### Próximos Pasos
1. Aprende sobre autenticación JWT
2. Explora bases de datos (SQL y NoSQL)
3. Implementa pruebas automatizadas
4. Aprende sobre Docker y despliegue en la nube

¡Feliz codificación! 🚀 Si tienes preguntas, no dudes en consultar la documentación oficial o buscar en la comunidad de desarrolladores.
