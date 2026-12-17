# Noctis Cards — EXPERIMENTAL / TEST ONLY

Noctis Room Cozy **01.D.R5** pour Home Assistant 2026.12.2 ou ultérieur. Type Lovelace : `custom:noctis-room-card`.

Le dossier `dist/` contient le module et les 46 WebP à charger à côté de celui-ci. Distribuer l’arbre entier en dépôt **Tableau de bord / Dashboard** avec `hacs.json` à la racine, sans actif JavaScript isolé. Marketplace ou HACS installe les fichiers automatiquement et gère une seule ressource Lovelace de type module. Une carte existante conserve sa configuration et son type.

Dans **Image de fond → Noctis Cozy → Salon rustique**, choisir l’illustration, puis associer les sources à vos entités : spot plafond, tableau, applique, guirlande et capteur binaire de foyer. Sans association le décor reste statique. Les associations ne sont pas déduites du groupe de commandes global. L’illustration et les cinq calques sont fournis, dans le périmètre autorisé pour Noctis Cards. La photographie originale et les configurations personnelles ne sont pas incluses.

L’ampoule bascule la lumière globale. Le pourcentage, le maintien sur l’ampoule, la flèche bas ou le menu **…** ouvrent les réglages. Le thermostat affiche le mode de l’entité, avec une consigne facultative.

La notice BSD-3-Clause de Lit figure dans [LIT-LICENSE.txt](LIT-LICENSE.txt) et dans le module JavaScript autonome.
