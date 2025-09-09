# Agente Financiero IA

Aplicación móvil y web con backend para la gestión financiera personal asistida por IA.

## 🚀 Características

- **Frontend**: Aplicación móvil y web desarrollada con Expo (React Native)
- **Backend**: API RESTful construida con FastAPI y SQLModel
- **Base de Datos**: SQLite (desarrollo) / PostgreSQL (producción)
- **Autenticación**: JWT (JSON Web Tokens)
- **IA**: Integración con modelos de IA para análisis y recomendaciones financieras

## 🛠️ Requisitos

- Node.js 18+
- Python 3.9+
- npm o yarn
- Git

## 🚀 Instalación

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/agente-financiero-ia.git
   cd agente-financiero-ia
   ```

2. Configurar el entorno:
   ```bash
   # Copiar el archivo de ejemplo .env
   cp .env.example .env
   # Editar las variables según sea necesario
   ```

3. Configurar el backend:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # En Windows: .\venv\Scripts\activate
   pip install -r requirements.txt
   ```

4. Configurar el frontend:
   ```bash
   cd ../app
   npm install
   # o
   yarn
   ```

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
