# Noctis Cards — EXPERIMENTAL / TEST ONLY

**Noctis Room Card — lot 01.B.** Carte Lovelace en lecture seule : température, humidité, présence et ouverture des portes et fenêtres. Les données proviennent des entités Home Assistant. La carte n’envoie aucune commande domotique.

## Installation expérimentale

Paquet destiné à être publié à la racine d’un dépôt **Dashboard** (`plugin`) de test, après validation du pilote. La cible de recette reste Home Assistant **2026.12.2 ou ultérieur**, sur une instance dédiée avec ressources Lovelace stockées.

- **Marketplace** : après publication autorisée des quatre fichiers, ajouter le lien du dépôt dans **Paramètres → Marketplace → Ajouter depuis un lien** et choisir **Tableau de bord**, puis **Installer**. Si le dépôt de test est déjà installé, appliquer sa mise à jour normale dans **Paramètres → Mises à jour**.
- **HACS** : ajouter le dépôt comme dépôt personnalisé de type **Dashboard**, puis le télécharger depuis sa fiche. La compatibilité avec des versions antérieures de Home Assistant n’est pas qualifiée.

Ouvrir un nouveau document Lovelace et vérifier la ressource `module` unique : `/local/community/<dépôt>/noctis-cards.js?v=…` sur Marketplace, ou `/hacsfiles/<dépôt>/noctis-cards.js?hacstag=…` avec HACS. Ajouter **Noctis Room Card** depuis le sélecteur. Le type YAML reste `custom:noctis-room-card`.

## Configuration et retrait

Sélectionner une zone pour détecter les capteurs, ou choisir les entités manuellement dans l’éditeur. Pour chaque information, régler la visibilité, le texte et l’icône, le mode de rendu et l’icône personnalisée. Les réglages de dimensions restent dans Lovelace. Les cartes de démonstration existantes conservent leurs options ; la température, l’humidité et la présence affichent désormais des valeurs réelles ou l’état « Indisponible ».

Pour une installation dédiée à cette recette, supprimer le tableau de test puis désinstaller le paquet depuis sa fiche et retirer son lien. Après rechargement, vérifier la disparition de la ressource et de la carte. Pour une mise à jour d’un dépôt de test préexistant, suivre le retour de version autorisé plutôt qu’une désinstallation.

## Licence

Distribution de test. La notice BSD-3-Clause de Lit figure dans [LIT-LICENSE.txt](LIT-LICENSE.txt) et dans le module JavaScript autonome.
