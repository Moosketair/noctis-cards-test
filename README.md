# Noctis Room · 01.D.R7.7 — candidat expérimental

Type Lovelace : `custom:noctis-room-card`. Conserver `dist/noctis-cards.js` avec les 46 WebP Cozy du même dossier. [Licence Lit](LIT-LICENSE.txt).

Dans **Équipements et informations → Ambiance intérieure**, choisir l’appareil ou les deux sources manuellement. Choisir ensuite le style d’historique : Courbes fines, Relief lumineux ou Mini-courbes. Par défaut, le graphique est désactivé. Les relevés proviennent de Recorder. Appuyer sur une valeur pour ouvrir sa fiche historique native.

**Migration R7.6** : Onde diffuse (`history.style: wave`) devient Courbes fines (`fine`) à la lecture et à la prochaine édition, avec les mêmes couleurs, mesures, période et opacité.

Les couleurs restent fixes par défaut. En coloration de confort, la température passe du bleu au vert puis au rouge ; l’humidité, en tirets en superposition, passe de l’ambre au turquoise puis au violet. Les valeurs actuelles ont leur propre option, même sans historique. Dans **Personnalisé**, ouvrir **Personnaliser les seuils** pour régler les limites inclusives en °C et en %.

Profils indicatifs Noctis : Chambre 17–19 °C, Salon et Salle à manger 19–21 °C, Bureau 19–22 °C, Cuisine 18–21 °C, Salle de bains 20–22 °C, Personnalisé 18–22 °C initialement. Humidité : 40–60 % par défaut. Ces choix graphiques s’inspirent des repères de l’ADEME sur [l’air intérieur](https://agirpourlatransition.ademe.fr/particuliers/proteger-sante/eviter-polluants/respirer-air-sain-chez-soi) et [l’usage des pièces](https://agirpourlatransition.ademe.fr/particuliers/economiser/energie/20-solutions-reduire-consommation-electricite). Ils n’ont aucune portée médicale ni aucun effet sur les consignes.

Dans **Sections**, réactiver **Utiliser la taille recommandée** pour adapter la hauteur Immersive à l’image et au bandeau. Une hauteur manuelle recadre proportionnellement l’image avec ses calques.

Dans **Chauffage et climatisation**, régler séparément l’icône, le nom du mode, les consignes et le masquage à l’arrêt. Pour voir le mode automatique et ses deux consignes, cocher icône et consignes. Feu et flocon identifient les bornes. Les commandes restent indépendantes. Dans **Réglages avancés**, modifier l’ordre des indicateurs, le menu, les décimales ou les icônes de mesure.

Dans **Équipements et informations → Ouvertures**, ajouter les contacts et choisir le type, l’affichage et l’ordre de chaque ouverture. L’option **Uniquement si ouverte** libère la place dès qu’une fermeture est confirmée. Un état incertain garde un symbole distinct. Pour utiliser un contact non classé, activer les entités atypiques.

Les groupes Portes et Fenêtres existants gardent leurs réglages. Ils sont visibles sous **Groupes hérités** ; **Séparer** est une action volontaire qui transforme un groupe de sources manuelles en indicateurs individuels.

Lorsque le menu est actif, il affiche toujours « … ». Les messages de commande restent consultables dans la fiche de l’équipement. Lorsque le menu est masqué, ouvrir les réglages par le raccourci de l’équipement, ou par le bouton texte proposé si aucun raccourci ne donne accès aux commandes.
