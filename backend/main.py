from fastapi import FastAPI
import httpx

app = FastAPI()

@app.get("/")
async def root():
    return {"status": "Backend Online"}

@app.get("/api/externa")
async def llamar_api():
    async with httpx.AsyncClient() as client:
        # Ejemplo con una API de prueba
        res = await client.get("https://jsonplaceholder.typicode.com/todos/1")
        return res.json()