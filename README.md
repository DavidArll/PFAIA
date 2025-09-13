# Agente Financiero IA / Financial Agent AI

Aplicación móvil y web con backend para la gestión financiera personal asistida por IA.
Mobile and web application with backend for AI-assisted personal financial management.

## 📋 Tabla de Contenidos / Table of Contents
- [Descripción / Description](#descripción--description)
- [Características / Features](#-características--features)
- [Requisitos / Requirements](#-requisitos--requirements)
- [Instalación / Installation](#-instalación--installation)
- [Estructura del Proyecto / Project Structure](#-estructura-del-proyecto--project-structure)
- [Desarrollo / Development](#-desarrollo--development)
- [Contribución / Contributing](#-contribución--contributing)
- [Licencia / License](#-licencia--license)

## 📝 Descripción / Description

Agente Financiero IA es una aplicación que ayuda a los usuarios a gestionar sus finanzas personales con la ayuda de inteligencia artificial. La aplicación permite realizar un seguimiento de gastos, ingresos, inversiones y proporciona recomendaciones personalizadas.

Financial Agent AI is an application that helps users manage their personal finances with the assistance of artificial intelligence. The app allows tracking expenses, income, investments, and provides personalized recommendations.

## 🚀 Características / Features

- **Frontend**: Aplicación móvil y web desarrollada con Expo (React Native) / Mobile and web application developed with Expo (React Native)
- **Backend**: API RESTful construida con FastAPI y SQLModel / RESTful API built with FastAPI and SQLModel
- **Base de Datos**: SQLite (desarrollo) / PostgreSQL (producción) / SQLite (development) / PostgreSQL (production)
- **Autenticación**: JWT (JSON Web Tokens)
- **IA**: Integración con modelos de IA para análisis y recomendaciones financieras / AI integration for financial analysis and recommendations
- **Multiplataforma**: Funciona en iOS, Android y web / Works on iOS, Android, and web

## 🛠️ Requisitos / Requirements

- Node.js 18+
- Python 3.9+
- npm o yarn
- Git
- Expo CLI (para desarrollo móvil) / Expo CLI (for mobile development)

## 🚀 Instalación / Installation

1. **Clonar el repositorio / Clone the repository**
   ```bash
   git clone https://github.com/tu-usuario/agente-financiero-ia.git
   cd agente-financiero-ia
   ```

2. **Configurar el entorno / Set up the environment**
   ```bash
   # Copiar el archivo de ejemplo .env / Copy the .env example file
   cp .env.example .env
   # Editar las variables según sea necesario / Edit the variables as needed
   ```

3. **Configurar el backend / Set up the backend**
   ```bash
   cd backend
   # Crear entorno virtual / Create virtual environment
   python -m venv .venv
   # Activar entorno virtual / Activate virtual environment
   # En Windows: .\.venv\Scripts\activate
   # En macOS/Linux: source .venv/bin/activate
   
   # Instalar dependencias / Install dependencies
   pip install -r requirements.txt
   
   # Iniciar el servidor de desarrollo / Start development server
   uvicorn main:app --reload
   ```

4. **Configurar el frontend / Set up the frontend**
   ```bash
   cd ../app
   # Instalar dependencias / Install dependencies
   npm install
   # o / or
   yarn
   
   # Iniciar la aplicación / Start the application
   npm start
   # o / or
   yarn start
   ```

## 📁 Estructura del Proyecto / Project Structure

```
agente-financiero-ia/
├── app/                    # Frontend (Expo + React Native)
│   ├── app/                # Código fuente principal / Main source code
│   │   ├── _layout.tsx     # Configuración de navegación / Navigation configuration
│   │   ├── index.tsx       # Pantalla principal / Home screen
│   │   └── reportes.tsx    # Pantalla de reportes / Reports screen
│   ├── App.tsx             # Componente raíz de la aplicación / Root component
│   └── package.json        # Dependencias del frontend / Frontend dependencies
└── backend/                # Backend (FastAPI)
    ├── main.py             # Punto de entrada del backend / Backend entry point
    └── requirements.txt    # Dependencias de Python / Python dependencies
```

## 💻 Desarrollo / Development

### Frontend

El frontend está construido con:
- React Native para aplicaciones móviles nativas
- Expo para desarrollo multiplataforma
- TypeScript para tipado estático
- Expo Router para la navegación

The frontend is built with:
- React Native for native mobile applications
- Expo for cross-platform development
- TypeScript for static typing
- Expo Router for navigation

### Backend

El backend está construido con:
- FastAPI como framework web
- SQLModel para la interacción con la base de datos
- Uvicorn como servidor ASGI

The backend is built with:
- FastAPI as web framework
- SQLModel for database interaction
- Uvicorn as ASGI server

## 🤝 Contribución / Contributing

Las contribuciones son bienvenidas. Por favor, lee las [pautas de contribución](CONTRIBUTING.md) para más información.

Contributions are welcome. Please read the [contributing guidelines](CONTRIBUTING.md) for more information.

## 📄 Licencia / License

Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más información.

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more information.

## 🏃‍♂️ Ejecución

### Backend
```bash
cd backend
uvicorn main:app --reload
```

### Frontend
```bash
cd app
expo start
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📧 Contacto

Tu Nombre - [@tuusuario](https://twitter.com/tuusuario) - email@ejemplo.com
