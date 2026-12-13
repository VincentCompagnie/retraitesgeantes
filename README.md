# Retraites Géantes

Jeu satirique en français pour navigateur. Trois tournées en vélo électrique à Saint-Rémy-de-Provence, Pont-l’Évêque et Chamonix sont chacune suivies d’une défense de mairie puis d’un combat contre un géant. La campagne comporte huit vagues de défense, trois arènes et 25 répliques à collectionner.

[Jouer en ligne](https://retraitesgeantes.vinceflibustier.chatgpt.site/) · [Affiche des trois étapes](public/affiche-promo.png)

## Déploiement Plesk

Le dépôt distant est `https://github.com/VincentCompagnie/retraitesgeantes.git`. Sélectionner la branche **`plesk`**. Sa racine contient la version statique du jeu. Plesk peut déployer les fichiers directement, sans compilation.

1. Dans Git pour le domaine `vincentflibustier.com`, connecter le dépôt distant en HTTPS.
2. Choisir la branche `plesk` et le dossier de publication **`httpdocs/retraitesgeantes`** si `httpdocs` est la racine du site. Si la racine du domaine est différente, viser son sous-dossier `retraitesgeantes`.
3. Déployer, puis ouvrir [le jeu](https://vincentflibustier.com/retraitesgeantes/). Vérifier que le serveur ajoute le slash final aux URL des dossiers et sert `index.html`.
4. Si le site utilise un cache, purger uniquement le chemin du jeu après une mise à jour.

Le dossier de publication doit être dédié au jeu. Les ressources et les modules JavaScript utilisent des chemins relatifs. Les polices, illustrations, modèles, musiques et voix sont livrés avec le jeu. Aucun serveur Node, PHP ou base de données nécessaire.

## Jouer

**Jouer** démarre une campagne. Dans le briefing, **Choisir une étape** ouvre la partie libre sans effacer la campagne. **Continuer** reprend au début de la dernière phase atteinte, tournée, défense ou duel. Commencer une nouvelle tournée de campagne en Provence remplace la sauvegarde. Les réglages, les records et le bingo restent sur le navigateur utilisé.

| Action | Clavier et souris | Manette standard | Tactile |
| --- | --- | --- | --- |
| Diriger | ← → ou Q D | Stick gauche | Flèches |
| Turbo et frein | ↑ et ↓ | R2 et L2 | Éclair et main |
| Distribuer | Espace | ✕ ou A | Enveloppe |
| Choisir un stand | 1, 2, 3 ou clic | L1 et R1 | Toucher le stand |
| Construire ou améliorer | Clic sur le terrain | Croix directionnelle puis ✕ ou A | Toucher l’emplacement |
| Lancer une vague | Espace ou bouton | □ ou X | Bouton de vague |
| Sonner la cloche | Espace pendant la vague | △ ou Y | Cloche |
| Tourner dans l’arène | ← → ou Q D | Stick gauche | Flèches |
| Envoyer des avis en continu | Maintenir Espace | Maintenir ✕ ou A | Maintenir l’enveloppe |
| Esquiver | Maj ou ↑ | R2 | Éclair |
| Pause | Échap ou P | Options ou Menu | Pause |

### Tournée

Le vélo avance seul. Maintenir la distribution pour envoyer automatiquement les avis ou appuyer dans la zone turquoise pour des lancers parfaits. Chaque avis vaut 100 points et un crédit de défense. Un lancer parfait rapporte 75 points de plus, 10 par lancer parfait précédent dans la série et 25 en plein turbo. Une collision coûte un cœur et interrompt la série. Frôler un habitant sans le toucher rapporte 35 points. Les étoiles donnent 25 points, les éclairs rechargent la batterie et les cœurs réparent le vélo.

### Défense

Placer un stand sur un **+**, puis le sélectionner à nouveau pour l’améliorer. Les améliorations coûtent quatre puis huit crédits. La revente rembourse tout entre deux vagues. Le café ralentit et renforce le loto de 50 %. Le loto distrait jusqu’à trois personnes et la sono monte en puissance sur une même cible. La cloche immobilise la foule pendant 2,5 secondes. Le bouton de vague change la vitesse de simulation.

Les deux seuils de progression coûtent chacun dix points de budget par vague. Chaque arrivée à la mairie coûte vingt points, celle du Roi des retraites en coûte quarante. La pluie accélère les véhicules en Normandie. En Haute-Savoie, chaque seuil franchi ravive la colère des manifestants. Une victoire dans l’arène rapporte une étoile. Livrer toutes les maisons en ajoute une. La troisième exige 80 % du budget préservé et au moins un tiers de lancers parfaits.

### Arènes des géants

La victoire en défense sauvegarde le budget de la mairie et débloque le combat. Bernard le Flambeur lance des pièces en Provence. Chantal la Tornade charge en scooter sous la pluie normande. Monique des Glaces provoque des avalanches à Chamonix. On peut aussi y accéder par **Jouer → Choisir une étape → ville → Affronter le boss directement**. Ce raccourci préserve la sauvegarde et ne donne aucun point de campagne.

Tourner autour du géant, éviter les zones rouges et maintenir la distribution. Le coursier vise tout seul. Esquiver quand le cercle atteint le vélo pour traverser l’onde de choc. Une esquive parfaite renforce l’avis suivant. Pendant les pauses du géant, les avis ordinaires comptent double. La victoire rapporte 500 points, plus 100 par cœur restant et 50 par esquive parfaite.

### Le bingo boomer

Les 25 cases s’allument au fil de la partie. Choisir une case dorée pour réécouter la phrase avec la voix de Bernard ou de Chantal. Les deux versions sont livrées avec le jeu. Cette collection est indépendante de la grille de la version 2. Les sauvegardes de campagne existantes restent utilisables.

### Image et son

Les réglages proposent les modes Auto, Cinéma et Fluidité, trois volumes indépendants et des options pour réduire les mouvements et couper les vibrations. Le mode Auto allège le rendu quand la cadence baisse. La manette et ses vibrations dépendent du navigateur et du périphérique. Certains navigateurs exigent un clic pour activer le son.

En tournée, **Pause → Mode photo** fige la scène. Glisser, utiliser les flèches ou le stick pour tourner autour du vélo. La molette, les boutons de zoom et les gâchettes règlent la distance. **Photo** enregistre un JPEG sans interface.

## Développement

La branche `main` contient les sources. Utiliser Node.js 22.12 ou ultérieur et un navigateur avec WebGL 2.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

La commande de compilation produit `dist/`. Les cinq suites Playwright de `npm test` utilisent Chromium. Définir la variable `CHROMIUM` avec le chemin du navigateur si nécessaire ou lancer `npx playwright install chromium`. Les tests accélèrent la simulation et ne calculent que les images observées. Ils couvrent les trois étapes, les défaites, les entrées clavier et tactiles, une manette simulée, la sauvegarde, le mode photo, les trois combats et la lecture des 50 prises du bingo. La variable facultative `CAPTURES` désigne un dossier existant pour les captures. Pour mettre à jour le site après une modification de `main`, publier le contenu de `dist/` à la racine de la branche `plesk`.

Le rendu utilise Three.js et WebGL 2. Le mode Cinéma ajoute occlusion ambiante, halos et étalonnage colorimétrique. Les villages et les places utilisent des groupes d’objets instanciés pour limiter le coût du rendu. Le coursier et son vélo sont produits dans Blender avec `blender --background --python art/cyclist.py`. Le modèle exporté est déjà inclus. Les personnages, décors et stands utilisent des maillages procéduraux. Le dossier `art/` contient aussi les générateurs de la partition, des voix et du lettrage. Les illustrations du menu, des étapes et des dialogues sont générées avec une IA. Voir les [crédits des voix](public/sounds/credits.txt) et les [licences](public/licences).

## Chiffres et fiction

L’hypothèse de jeu est un gel d’une hausse de 2,5 %. À partir de 2 000 € par mois, l’écart est de 50 € par rapport au montant attendu. La pension versée reste de 2 000 €. Les arbitrages budgétaires, personnages et coupes dans les services sont fictifs.

D’après le [rapport du Sénat sur l’article 35 du projet de financement de la Sécurité sociale pour 2027](https://www.senat.fr/rap/l26-144-2/l26-144-25.html#toc49), l’économie envisagée pour un gel partiel était de 4,1 milliards d’euros par rapport à la revalorisation de droit commun. Ce montant équivaut à environ 31 % des 13,4 milliards de crédits de paiement proposés pour la [mission Justice](https://www.senat.fr/rap/l26-156-318/l26-156-3180.html). Cette comparaison porte sur les projets initiaux et ne démontre aucun transfert de crédits.
