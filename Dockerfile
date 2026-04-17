# Usa uma imagem leve do Python
FROM python:3.12-slim

# Define o diretório de trabalho dentro do container
WORKDIR /app

# Instala apenas o essencial para o projeto
RUN apt-get update && apt-get install -y \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Configura o pip para não usar cache e tenta instalar dependências
# O erro de rede sugere problemas de DNS ou acesso no build.
# Tentaremos usar um espelho ou apenas configurar o build para ser mais robusto.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copia o restante do código do projeto
COPY . .

# Expõe a porta da API FastAPI
EXPOSE 8000

# Comando para rodar a aplicação
CMD ["uvicorn", "backend:app", "--host", "0.0.0.0", "--port", "8000"]
