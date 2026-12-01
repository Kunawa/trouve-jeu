#!/bin/bash
cd "$(dirname "$0")"

# Ferme un éventuel ancien serveur de l'éditeur
pkill -f "editeur-server.py" 2>/dev/null || true

echo "✨ Démarrage de l'Éditeur Visuel de Scénario..."
python3 editeur-server.py &
SERVER_PID=$!

sleep 0.8
open "http://localhost:8766"

echo ""
echo "✅ L'éditeur est ouvert dans ton navigateur (http://localhost:8766)."
echo "   Laisse cette fenêtre ouverte pendant que tu écris ton scénario."
echo "   Tu peux fermer cette fenêtre quand tu as terminé."
echo ""
wait $SERVER_PID
