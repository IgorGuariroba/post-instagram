#!/bin/bash

# Obtém o IP da rede local (interface ativa)
IP_LOCAL=$(hostname -I | awk '{print $1}')
PORTA=$(grep -A 1 'ports:' docker-compose.yml | grep -oP '\d+(?=:)' | head -n 1)

# Se não encontrar a porta no docker-compose, usa a padrão 8501
if [ -z "$PORTA" ]; then
  PORTA="8501"
fi

echo "🚀 Iniciando o Post Instagram AI..."
docker compose up -d --build

echo ""
echo "---------------------------------------------------"
echo "✅ Projeto rodando com sucesso!"
echo "📱 Para acessar do seu celular, use o link abaixo:"
echo "🔗 http://$IP_LOCAL:$PORTA"
echo "---------------------------------------------------"
echo "💡 Certifique-se de que o celular está no mesmo Wi-Fi."
