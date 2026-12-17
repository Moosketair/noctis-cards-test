# Noctis Cards — EXPERIMENTAL / TEST ONLY

Noctis Room Cozy **01.D.R7**, candidat pour Home Assistant 2026.12.2. Type Lovelace : `custom:noctis-room-card`.

Le dossier `dist/` contient le module et les 46 WebP à charger à côté de celui-ci. Installer l’arbre entier en dépôt **Tableau de bord / Dashboard**, avec `hacs.json` à la racine. Marketplace ou HACS installe les fichiers et gère une seule ressource Lovelace de type module.

L’éditeur sépare l’activation des catégories, leurs commandes et le rendu des lectures. Pour un éclairage minimal, laisser la commande marche/arrêt activée et masquer les lectures : le nom et l’icône du groupe restent des commandes. Un appui long ou **Flèche bas** ouvre les réglages. Pour afficher uniquement le pictogramme HVAC, choisir **Icône seule** pour le mode et masquer la consigne. Les réglages de la fenêtre HVAC restent accessibles. Le bouton **…** est facultatif.

Dans **Température**, la flèche de tendance est activée par défaut. Elle compare la mesure courante à un point réel enregistré par Recorder dans les **deux dernières heures** et âgé d’au moins **cinq minutes**, dans la même unité. Un écart inférieur à **0,1 °C** ou **0,18 °F** est stable ; aucune flèche ne s’affiche sans point comparable.

La notice BSD-3-Clause de Lit figure dans [LIT-LICENSE.txt](LIT-LICENSE.txt) et dans le module JavaScript autonome.
