# Noctis Cards — EXPERIMENTAL / TEST ONLY

**Noctis Room Card — lot 01.D.R4.** Carte Lovelace expérimentale : température, humidité, présence, portes et fenêtres, avec commandes facultatives des éclairages et d’une entité de chauffage/climatisation Home Assistant.

## Installation expérimentale

Dépôt **Tableau de bord** de test pour Home Assistant **2026.12.2 ou ultérieur**. Effectuer la recette sur une instance dédiée avec ressources Lovelace stockées.

- **Marketplace** : ajouter le dépôt via **Paramètres → Marketplace → Ajouter depuis un lien** et choisir **Tableau de bord**, puis **Installer**. Si le dépôt est déjà installé, appliquer sa mise à jour dans **Paramètres → Mises à jour**.
- **HACS** : ajouter le dépôt comme dépôt personnalisé de type **Dashboard**, puis le télécharger depuis sa fiche. Les versions antérieures de Home Assistant ne sont pas qualifiées.

Ouvrir un nouveau document Lovelace et vérifier la ressource `module` unique : `/local/community/<dépôt>/noctis-cards.js?v=…` sur Marketplace, ou `/hacsfiles/<dépôt>/noctis-cards.js?hacstag=…` avec HACS. Ajouter **Noctis Room Card** depuis le sélecteur. Le type YAML reste `custom:noctis-room-card`.

## Configuration et retrait

Sélectionner une zone pour détecter les capteurs ou choisir les entités manuellement. La précision des températures est réglable, avec une décimale par défaut. Les réglages de dimensions restent dans Lovelace.

Dans **Éclairages**, choisir la détection par zone ou une liste de lumières individuelles, avec une lumière globale facultative. Dans **Chauffage / climatisation**, choisir une seule entité `climate`. Les lectures et commandes se règlent séparément selon les capacités des entités. Les commandes sont désactivées dans l’aperçu. Les curseurs envoient la valeur au relâchement ; une confirmation dépend du retour d’état Home Assistant. N’utiliser que des entités de test pour la recette.

Choisir **Standard** (thème Home Assistant) ou **Immersif**. Le bandeau peut être inférieur, superposé, latéral ou automatique. Un appui sur la lumière globale bascule son état si autorisé ; un maintien, la flèche bas ou **…** donnent accès aux détails. Toucher une mesure pour consulter sa fiche et le thermostat pour le régler. Le menu regroupe également les éléments qui ne tiennent pas sur la carte.

Dans **Image de fond**, les douze illustrations **Cozy** sont incluses. Choisir les entités des sources lumineuses facultatives pour rendre l’illustration interactive. Les anciens décors restent disponibles, y compris l’ancien emplacement `scene: cozy` qui attend `/local/noctis/cozy.webp`. Avec une image personnelle, activer les zones puis placer les sources sur l’image ou laisser les zones désactivées. Les zones ne commandent pas l’équipement. Aucune image personnelle n’est incluse dans cette distribution.

```yaml
type: custom:noctis-room-card
name: Bureau
mode: immersive
band: bottom
background:
  cozy: bureau
  sources: [light.suspension, light.bureau]
lighting:
  global_entity: light.piece
  entities: [light.suspension, light.bureau]
```

Le dossier `dist/` contient le module et les fichiers WebP chargés à la demande. Garder les fichiers ensemble. Pour cette version expérimentale, utiliser l’arborescence du dépôt, sans module isolé en actif de release.

Pour une installation dédiée à cette recette, supprimer le tableau de test puis désinstaller le paquet depuis sa fiche et retirer son lien. Après rechargement, vérifier la disparition de la ressource et de la carte. Pour un dépôt préexistant, suivre le retour de version autorisé plutôt qu’une désinstallation.

## Licence

La notice BSD-3-Clause de Lit figure dans [LIT-LICENSE.txt](LIT-LICENSE.txt) et dans le module JavaScript autonome.
