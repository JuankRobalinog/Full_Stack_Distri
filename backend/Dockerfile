FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
# Docker descargará Python y las librerías aquí adentro
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]