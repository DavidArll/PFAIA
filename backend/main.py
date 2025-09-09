from fastapi import FastAPI

app = FastAPI(title="Agente Financiero API")

@app.get("/")
def read_root():
    return {"message": "Hello from FastAPI 🚀"}
