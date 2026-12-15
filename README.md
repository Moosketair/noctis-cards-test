# Noctis Cards — EXPERIMENTAL / TEST ONLY

Carte de démonstration **Noctis Room Card** pour une instance de test dédiée Home Assistant 2026.12.x, à partir de 2026.12.2. Les données affichées sont fictives. La carte ne commande aucun équipement.

## Installation de test

1. Utiliser uniquement une instance dédiée autorisée, avec les ressources Lovelace en mode stockage. Ne pas utiliser une instance hébergeant un tableau de production : le Marketplace inscrit le module comme ressource commune à l’instance.
2. Dans **Paramètres → Marketplace → Ajouter depuis un lien**, connecter GitHub si demandé et saisir `https://github.com/Moosketair/noctis-cards-test`. Choisir **Tableau de bord / Dashboard** (`plugin`) si le type est demandé. Ouvrir la fiche et choisir **Installer**. Le paquet vient de la branche `main`, sans release.
3. Vérifier la présence d’une seule ressource de type **module** à `/local/community/noctis-cards-test/noctis-cards.js?v=…`. Ne pas ajouter la ressource à la main. Recharger le navigateur, créer un tableau de test distinct et ajouter **Noctis Room Card** depuis le sélecteur. Son type Lovelace est `custom:noctis-room-card`.

## Retrait

Supprimer le tableau créé pour ce test, **désinstaller** Noctis Cards depuis sa fiche Marketplace, puis retirer le lien dans **Ajouter depuis un lien**. Recharger et vérifier que la ressource et la carte ont disparu. Ne retirer ni tableau, ni ressource, ni dépôt préexistants.

## Licences

Cette distribution est réservée au test et ne place pas le code Noctis sous licence libre. La notice BSD-3-Clause de Lit figure dans [LIT-LICENSE.txt](LIT-LICENSE.txt) et dans le module JavaScript autonome.
