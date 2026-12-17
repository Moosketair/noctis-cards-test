# Noctis Cards — EXPERIMENTAL / TEST ONLY

Noctis Room Cozy **01.D.R6**, candidat pour Home Assistant 2026.12.2. Type Lovelace : `custom:noctis-room-card`.

Le dossier `dist/` contient le module et les 46 WebP à charger à côté de celui-ci. Installer l’arbre entier en dépôt **Tableau de bord / Dashboard**, avec `hacs.json` à la racine. Marketplace ou HACS installe les fichiers et gère une seule ressource Lovelace de type module. Une carte existante conserve sa configuration et son type.

En Standard compact et dans le bandeau Cozy, l’icône de zone et le nom de la pièce basculent la lumière globale. Le raccourci de luminosité, le maintien sur la zone, la flèche bas ou le menu **…** ouvrent les réglages. Toucher la température ou l’humidité ouvre l’Historique natif du capteur. La tendance apparaît quand Home Assistant fournit une mesure historique comparable.

Dans l’éditeur, **Pièce et disposition** permet de personnaliser l’icône de zone et d’afficher ou masquer la tendance. Dans **Portes** ou **Fenêtres**, choisir **Pictogramme d’ouverture** : Velux, porte-fenêtre ou porte de garage. Le thermostat affiche le mode confirmé. Les boutons `−/+` ajustent la consigne ; en chauffage et climatisation combinés, ils ajustent séparément le seuil bas et le seuil haut.

Dans **Image de fond → Noctis Cozy → Salon rustique**, choisir l’illustration puis associer les sources à vos entités : spot plafond, tableau, applique, guirlande et capteur binaire de foyer. Sans association, le décor reste statique. Les associations ne sont pas déduites du groupe de commandes global. L’illustration et les cinq calques sont fournis, dans le périmètre autorisé pour Noctis Cards.

La notice BSD-3-Clause de Lit figure dans [LIT-LICENSE.txt](LIT-LICENSE.txt) et dans le module JavaScript autonome.
