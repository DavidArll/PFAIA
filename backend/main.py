from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from sqlmodel import SQLModel, create_engine, Session
from typing import Optional
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Database URL from environment variables
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./financial_agent.db")

# Create database engine
engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    """Create database tables if they don't exist"""
    SQLModel.metadata.create_all(engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    ""
    Handle application startup and shutdown events.
    """
    print("Creating database tables...")
    create_db_and_tables()
    print("Database tables created.")
    yield
    # Clean up resources here if needed

# Create FastAPI app
app = FastAPI(
    title="Agente Financiero IA API",
    description="API para el Agente Financiero con IA",
    version="0.1.0",
    lifespan=lifespan
)

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database dependency
def get_session():
    with Session(engine) as session:
        yield session

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Bienvenido a la API del Agente Financiero IA",
        "docs": "/docs",
        "redoc": "/redoc"
    }

# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Import and include routers here
# from .routers import users, transactions, ai
# app.include_router(users.router, prefix="/api/v1/users", tags=["users"])
# app.include_router(transactions.router, prefix="/api/v1/transactions", tags=["transactions"])
# app.include_router(ai.router, prefix="/api/v1/ai", tags=["ai"])
