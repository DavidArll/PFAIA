"""
main.py

Punto de entrada principal de la API del Agente Financiero.
Desarrollado con FastAPI, proporciona los endpoints para la aplicación móvil.

Main entry point for the Financial Agent API.
Built with FastAPI, it provides the endpoints for the mobile application.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Crear una instancia de la aplicación FastAPI
# Create a FastAPI application instance
app = FastAPI(
    title="Agente Financiero API",
    description="API para la aplicación de gestión financiera personal",
    version="0.1.0"
)

# Configuración de CORS (Cross-Origin Resource Sharing)
# CORS configuration (Cross-Origin Resource Sharing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En producción, especificar los orígenes permitidos
    allow_credentials=True,
    allow_methods=["*"],  # Permitir todos los métodos HTTP
    allow_headers=["*"],  # Permitir todos los encabezados
)

# Ruta de ejemplo - Página de inicio
# Example route - Home page
@app.get("/")
async def read_root():
    """
    Endpoint raíz que devuelve un mensaje de bienvenida.
    Root endpoint that returns a welcome message.
    
    Returns:
        dict: Un diccionario con un mensaje de bienvenida.
              A dictionary with a welcome message.
    """
    return {"message": "Bienvenido a la API del Agente Financiero 🚀 / Welcome to the Financial Agent API 🚀"}

# Ejemplo de ruta con parámetros
# Example route with parameters
@app.get("/saludo/{nombre}")
async def saludar(nombre: str):
    """
    Endpoint de ejemplo que saluda al usuario.
    Example endpoint that greets the user.
    
    Args:
        nombre (str): Nombre del usuario a saludar.
                     Name of the user to greet.
    
    Returns:
        dict: Un diccionario con un saludo personalizado.
              A dictionary with a personalized greeting.
    """
    return {"mensaje": f"¡Hola {nombre}! Bienvenido al Agente Financiero.",
            "message": f"Hello {nombre}! Welcome to the Financial Agent."}

# Nota: Este es un archivo de ejemplo básico.
#       En una aplicación real, considera dividir el código en módulos:
#       - routers/ para las rutas
#       - models/ para los modelos de datos
#       - services/ para la lógica de negocio
#       - config/ para la configuración
#
# Note: This is a basic example file.
#       In a real application, consider splitting the code into modules:
#       - routers/ for routes
#       - models/ for data models
#       - services/ for business logic
#       - config/ for configuration
