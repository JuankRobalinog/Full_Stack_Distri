from fastapi import FastAPI
import httpx
import psycopg2
import os

app = FastAPI()

# Configuración de la base de datos (tomada del docker-compose)
DB_NAME = "app_db"
DB_USER = "user"
DB_PASS = "password"
DB_HOST = "db"

@app.get("/")
async def root():
    # Intentar una conexión rápida a la BD para verificar
    try:
        conn = psycopg2.connect(dbname=DB_NAME, user=DB_USER, password=DB_PASS, host=DB_HOST)
        conn.close()
        status_db = "Conectado a PostgreSQL"
    except Exception as e:
        status_db = f"Error de conexión: {str(e)}"
    
    return {"mensaje": "Backend Online", "database": status_db}

@app.get("/api-externa")
async def call_api():
    async with httpx.AsyncClient() as client:
        response = await client.get("https://jsonplaceholder.typicode.com/todos/1")
        return response.json()