FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    CIVICCONNECT_DB_PATH=/data/civicconnect.db

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend ./backend
COPY frontend ./frontend

RUN useradd --system --uid 10001 --create-home civicconnect \
    && mkdir -p /data \
    && chown civicconnect:civicconnect /data

WORKDIR /app/backend
USER civicconnect

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
