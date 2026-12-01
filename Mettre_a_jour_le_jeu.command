#!/bin/zsh
cd "$(dirname "$0")"
echo "🔄 Compilation des médias, icônes et réglages..."
node build.js || { echo "❌ Erreur de compilation"; read -k 1 "?Appuie sur une touche..."; exit 1; }
echo "🚀 Envoi vers GitHub (mise à jour Samsung)..."
git add -A
git commit -m "Mise a jour manuelle des medias/reglages" || echo "Aucun changement à commiter."
git push origin main
echo "✅ Terminé ! Ton application Samsung sera à jour dans ~30 secondes."
read -k 1 "?Appuie sur une touche pour fermer..."
