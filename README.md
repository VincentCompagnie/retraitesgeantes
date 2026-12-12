# Retraites Géantes

Jeu satirique en français pour navigateur. Trois tournées en vélo électrique à Saint-Rémy-de-Provence, Pont-l’Évêque et Chamonix alternent avec huit vagues de défense de mairie. Les répliques des habitants complètent un bingo de 25 cases.

## Déploiement Plesk

Le dépôt distant est `https://github.com/VincentCompagnie/retraitesgeantes.git`. Sélectionner la branche **`plesk`**. Sa racine contient la version statique du jeu. Plesk peut déployer les fichiers directement, sans compilation.

1. Dans Git pour le domaine `vincentflibustier.com`, connecter le dépôt distant en HTTPS.
2. Choisir la branche `plesk` et le dossier de publication **`httpdocs/retraitesgeantes`** si `httpdocs` est la racine du site. Si la racine du domaine est différente, viser son sous-dossier `retraitesgeantes`.
3. Déployer, puis ouvrir [le jeu](https://vincentflibustier.com/retraitesgeantes/). Vérifier que le serveur ajoute le slash final aux URL des dossiers et sert `index.html`.
4. Si le site utilise un cache, purger uniquement le chemin du jeu après une mise à jour.

Le dossier de publication doit être dédié au jeu. Les ressources et les modules JavaScript utilisent des chemins relatifs. Les polices, illustrations, modèles, musiques et voix sont livrés avec le jeu. Aucun serveur Node, PHP ou base de données nécessaire.

## Jouer

- Le vélo avance seul. Flèches gauche et droite pour diriger, haut pour le turbo, bas pour freiner. Espace distribue l’avis à la boîte indiquée en jaune. Sur écran tactile, utiliser les flèches, l’éclair et l’enveloppe. Toucher la route distribue aussi l’avis.
- Cinq collisions mettent le vélo hors service. Chaque avis distribué donne un crédit pour la défense.
- Choisir un stand et toucher un emplacement marqué **+**. Le café ralentit, le loto distrait jusqu’à trois personnes et la sono calme une personne à la fois. Toucher un stand existant pour l’améliorer. Les améliorations coûtent quatre puis huit crédits.
- Pendant la vague, la cloche interrompt la foule pendant 2,5 secondes. Le bouton de lancement permet aussi d’accélérer la vague. Les deux seuils de progression coûtent chacun dix points par vague. Chaque arrivée à la mairie coûte vingt points.
- Échap ou P met le jeu en pause. Le bingo, le meilleur score et le réglage du son sont conservés par le navigateur dans le stockage local.

## Développement

La branche `main` contient les sources. Utiliser Node.js 22.12 ou ultérieur et un navigateur avec WebGL 2.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

La commande de compilation produit `dist/`. Les deux suites Playwright de `npm test` utilisent Chromium. Définir la variable `CHROMIUM` avec le chemin du navigateur si nécessaire ou lancer `npx playwright install chromium`. Les tests accélèrent la simulation et ne calculent que les images observées. La variable facultative `CAPTURES` désigne un dossier existant pour les captures. Pour mettre à jour le site après une modification de `main`, publier le contenu de `dist/` à la racine de la branche `plesk`.

Le rendu utilise Three.js. Le coursier et son vélo sont produits dans Blender avec `blender --background --python art/cyclist.py`. Le modèle exporté est déjà inclus. Les personnages, décors et stands utilisent des maillages procéduraux. Le dossier `art/` contient aussi les générateurs de la partition, des voix et du lettrage. Les illustrations du menu et des dialogues sont générées avec une IA. Voir les [crédits des voix](public/sounds/credits.txt) et les [licences](public/licences).

## Chiffres et fiction

L’hypothèse de jeu est un gel d’une hausse de 2,5 %. À partir de 2 000 € par mois, l’écart est de 50 € par rapport au montant attendu. La pension versée reste de 2 000 €. Les arbitrages budgétaires, personnages et coupes dans les services sont fictifs.

D’après le [rapport du Sénat sur l’article 35 du projet de financement de la Sécurité sociale pour 2027](https://www.senat.fr/rap/l26-144-2/l26-144-25.html#toc49), l’économie envisagée pour un gel partiel était de 4,1 milliards d’euros par rapport à la revalorisation de droit commun. Ce montant équivaut à environ 31 % des 13,4 milliards de crédits de paiement proposés pour la [mission Justice](https://www.senat.fr/rap/l26-156-318/l26-156-3180.html). Cette comparaison porte sur les projets initiaux et ne démontre aucun transfert de crédits.
