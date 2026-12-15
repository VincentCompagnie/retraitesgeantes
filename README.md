# Retraites Géantes

Jeu satirique en français pour navigateur. La campagne se déroule en douze épreuves, entre trois villes et trois boss. Les 25 répliques du bingo existent avec cinq voix différentes.

[Jouer en ligne](https://retraitesgeantes.vinceflibustier.chatgpt.site/) · [Voir la bande-annonce](https://retraitesgeantes.vinceflibustier.chatgpt.site/bande-annonce) · [Pochette PC CD-ROM](public/pochette.png)

| Ville | Parcours de campagne |
| --- | --- |
| Saint-Rémy-de-Provence | Vélo, défense de la mairie, Bernard, descente, bal des seniors, dernier TER |
| Pont-l’Évêque | Évasion du loto, buffet à volonté, Chantal |
| Chamonix | Valises de Bernard, ruée à l’hyper, Monique des Glaces |

Le circuit complet de six épreuves reste disponible dans chaque ville en partie libre. Les trois parcours de descente, les partitions du bal et les réseaux ferroviaires changent avec la région. La bande-annonce de 30 secondes montre onze épreuves et fait entendre sept répliques. Le lecteur de `bande-annonce.html` permet d’accéder directement aux séquences, par exemple [la descente à 0:10](https://retraitesgeantes.vinceflibustier.chatgpt.site/bande-annonce#descente) ou [le bal à 0:12](https://retraitesgeantes.vinceflibustier.chatgpt.site/bande-annonce#bal).

## Mon colis de Noël

[Jouer au DLC autonome](https://retraitesgeantes.vinceflibustier.chatgpt.site/mon-colis-de-noel/) · [Voir la bande-annonce de Noël](https://retraitesgeantes.vinceflibustier.chatgpt.site/mon-colis-de-noel/bande-annonce.html) · [Affiche officielle](mon-colis-de-noel/public/affiche-officielle.png)

À Noël, la mairie offre à Monique 150 g de foie gras. Elle trouve la portion un peu juste. Après la cinématique de 30 secondes, dirigez Monique avec les flèches, Q et D ou en glissant le doigt. Espace ou le bouton « Aspirer » attirent les provisions. Le foie gras rapporte trois bouchées. À 90 bouchées, la France passe au dessert. Le chronomètre et la meilleure série départagent les parties.

Les modèles, les caméras, les décors et la finale sont générés en 3D dans le navigateur. La qualité se règle dans « Comment jouer » et dans le menu de pause. Les 53 prises en français, dont 40 nouvelles et 13 du bingo, sont enregistrées avec ElevenLabs et incluses dans le jeu. « Radio Noël » permet d’écouter 24 extraits. Les flashs, sondages et déclarations du gouvernement sont des parodies. Les partitions sont générées avec `art/colis_score.py`.

Après `npm ci`, utilisez `npm run dev:noel`, `npm run test:noel` et `npm run build:noel` pour travailler sur cette aventure séparément. La compilation complète `npm run build` inclut également le DLC. Pour le publier seul sur Plesk, copiez le contenu de `dist/mon-colis-de-noel/` dans le dossier public de votre choix et ouvrez son URL avec une barre oblique finale. Le lecteur, les sons et les polices sont autonomes. Aucun identifiant, serveur applicatif ou accès API n’est nécessaire.

## Doublage ElevenLabs

Les cinq personnages, les trois appels radio et la foule utilisent uniquement des prises ElevenLabs v3 enregistrées en français. Le lecteur du bingo et les scènes de jeu puisent dans la même banque de 125 répliques. La vitesse de lecture des répliques est fixe. En cas de problème réseau, le jeu conserve les sous-titres et réessaie de charger le fichier à la réplique suivante. Il ne fait jamais appel à la synthèse vocale de l’appareil.

Vite incorpore les repères de `src/cues/` dans le JavaScript. Le site fonctionne donc aussi quand Plesk interdit le téléchargement des fichiers JSON. Les MP3 sont inclus et aucune clé n’est nécessaire.

## Déploiement Plesk

### Installation par ZIP

Dans le gestionnaire de fichiers Plesk, extraire le contenu du ZIP prêt pour Plesk dans `httpdocs/retraitesgeantes/` si la racine du site est `httpdocs`. Vérifier que `index.html`, `bande-annonce.html` et le dossier `assets/` se trouvent directement dans ce répertoire. Ouvrir ensuite [le jeu](https://vincentflibustier.com/retraitesgeantes/) et [la bande-annonce](https://vincentflibustier.com/retraitesgeantes/bande-annonce.html). Conserver le ZIP des sources en dehors de la racine publique.

### Déploiement par Git

Le dépôt distant est `https://github.com/VincentCompagnie/retraitesgeantes.git`. Sélectionner la branche **`plesk`**. Sa racine contient la version statique du jeu. Plesk peut déployer les fichiers directement, sans compilation.

1. Dans Git pour le domaine `vincentflibustier.com`, connecter le dépôt distant en HTTPS.
2. Choisir la branche `plesk` et le dossier de publication **`httpdocs/retraitesgeantes`** si `httpdocs` est la racine du site. Si la racine du domaine est différente, viser son sous-dossier `retraitesgeantes`.
3. Déployer, puis ouvrir [le jeu](https://vincentflibustier.com/retraitesgeantes/). Vérifier que le serveur ajoute le slash final aux URL des dossiers et sert `index.html`.
4. Si le site utilise un cache, purger uniquement le chemin du jeu après une mise à jour.

Le dossier de publication doit être dédié au jeu. Les ressources et les modules JavaScript utilisent des chemins relatifs. Les polices, illustrations, modèles, musiques et voix sont livrés avec le jeu. Aucun serveur Node, PHP ou base de données nécessaire.

## Jouer

Depuis l’accueil, **Choisir une épreuve** permet de lancer directement l’un des douze défis de la campagne, dont les trois boss. Le bouton de pause permet de revenir à la grille. La défense de la mairie seule commence avec 22 crédits, comme après une tournée parfaite. Les parties libres ne modifient pas la sauvegarde de campagne.

**Jouer** démarre une campagne. Dans le briefing, **Choisir une étape** ouvre la partie libre sans effacer la campagne. **Continuer** reprend au début de la dernière épreuve atteinte. Les défis isolés de la partie libre conservent la sauvegarde. Commencer une nouvelle tournée de campagne en Provence remplace la sauvegarde. Les réglages, les records et le bingo restent sur le navigateur utilisé.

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

### Descente, bal et train

- **La grande échappée** se joue face caméra, avec trois files. Les flèches changent de file, Espace fait sauter. Les étoiles et les tremplins augmentent l’avance. Le panneau montre la prochaine rangée et le temps avant son arrivée.
- **Le bal des seniors** se joue sur 64 temps. Quand la note traverse l’anneau, appuyer sur la bonne flèche. Espace peut remplacer la flèche vers le haut. Il faut réussir la moitié des pas. L’horloge audio cadence la partie avec un secours visuel en cas de problème de son.
- **Le dernier TER** demande d’amener chaque train au quai de même lettre. Toucher les aiguillages ou les basculer avec les chiffres 1 à 3. La troisième erreur fait rater le départ.

### Épreuves des deux autres villes

- **L’évasion du loto** donne deux minutes pour trouver trois chiffres, ouvrir le coffre et sortir de la salle des fêtes. La touche I affiche un indice.
- **Le buffet à volonté** demande de servir dix clients en 50 secondes. Cliquer sur les plats ou utiliser les touches 1 à 6 dans l’ordre de la commande.
- **Les valises de Bernard** demande douze bonnes décisions sur seize. Laisser passer les souvenirs avec la flèche gauche et saisir les billets ou les lingots avec la flèche droite.

### La ruée à l’hyper

À Chamonix, l’Hyper 8 ouvre ses portes juste après les valises de Bernard. Les clients se précipitent sur six frigos à −50 % et six packs de Cristaline. Après les trois vagues, il faut qu’il reste **au moins un article de chaque**. Un client qui repart avec un article peut encore le rendre tant qu’il n’a pas franchi la caisse.

Placer un stand sur un **+** oblige les clients à le contourner. La dégustation les ralentit et renforce les bons de réduction, qui distraient trois clients à la fois. La caisse express gagne 60 % d’efficacité sur les chariots au retour. Pour améliorer un stand, le toucher une seconde fois. Entre les vagues, utiliser **Revendre** pour récupérer les crédits investis. Une annonce au micro immobilise toute la foule pendant 2,8 secondes. Elle se recharge en 13 secondes.

| Action | Clavier | Manette |
| --- | --- | --- |
| Sélectionner un stand | 1, 2, 3 | L1 / R1 ou LB / RB |
| Déplacer le curseur | Flèches | Stick gauche ou croix |
| Poser ou améliorer | Espace | ✕ ou A |
| Revendre | Suppr | ○ ou B |
| Ouvrir les portes ou lancer la vague | Entrée | □ ou X |
| Faire une annonce au micro | M | △ ou Y |
| Changer la vitesse | F | R2 ou RT |
| Caméra rapprochée | C | L2 ou LT |

**Caméra** montre la file derrière les portes vitrées avant le départ et suit les clients dans le magasin pendant la vague. Toucher la scène ou appuyer de nouveau sur C pour retrouver la vue tactique. Désactiver les animations dans les réglages pour éviter le passage automatique à la caméra rapprochée à l’ouverture.

Pour lancer [la ruée à l’hyper](https://retraitesgeantes.vinceflibustier.chatgpt.site/#hyper) seule, choisir **Choisir une épreuve → La ruée à l’hyper** ou ajouter `#hyper` à l’adresse du jeu. La partie libre conserve la progression de la campagne.

### Le bingo boomer

Les 25 cases s’allument au fil de la partie. Choisir une case dorée pour réécouter la phrase avec la voix de Bernard, Chantal, Monique, Gérard ou Marcel. Les 125 prises ElevenLabs v3 sont incluses. Le jeu ne transmet aucun son ni aucun texte au fournisseur. Pour réassembler les répliques à partir des enregistrements locaux, utiliser `python3 art/sound_cast.py dossier-des-prises`. Les fichiers portent le prénom suivi de l’indice de la case de 00 à 24, par exemple `Chantal00.mp3`. Cette collection est indépendante de la grille de la version 2. Les sauvegardes de campagne existantes restent utilisables.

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

La commande de compilation produit `dist/`. Les suites Playwright de `npm test` utilisent Chromium. Définir la variable `CHROMIUM` avec le chemin du navigateur si nécessaire ou lancer `npx playwright install chromium`. Les tests accélèrent la simulation et ne calculent que les images observées. Ils couvrent les trois étapes, les défaites, les entrées clavier et tactiles, une manette simulée, la sauvegarde, le mode photo, les trois combats et la lecture des 125 prises du bingo et les épreuves supplémentaires. La variable facultative `CAPTURES` désigne un dossier existant pour les captures. Pour mettre à jour le site après une modification de `main`, publier le contenu de `dist/` à la racine de la branche `plesk`.

Le rendu utilise Three.js et WebGL 2. Le mode Cinéma ajoute occlusion ambiante, halos et étalonnage colorimétrique. Les villages et les places utilisent des groupes d’objets instanciés pour limiter le coût du rendu. Le coursier et son vélo sont produits dans Blender avec `blender --background --python art/cyclist.py`. Le modèle exporté est déjà inclus. Les personnages, décors et stands utilisent des maillages procéduraux. Le dossier `art/` contient aussi les scripts de création de la partition et du lettrage et de montage des prises audio. Les illustrations du menu, des étapes et des dialogues sont générées avec une IA. Voir les [crédits des voix](public/sounds/credits.txt) et les [licences](public/licences).

## Chiffres et fiction

L’hypothèse de jeu est un gel d’une hausse de 2,5 %. À partir de 2 000 € par mois, l’écart est de 50 € par rapport au montant attendu. La pension versée reste de 2 000 €. Les arbitrages budgétaires, personnages et coupes dans les services sont fictifs.

D’après le [rapport du Sénat sur l’article 35 du projet de financement de la Sécurité sociale pour 2027](https://www.senat.fr/rap/l26-144-2/l26-144-25.html#toc49), l’économie envisagée pour un gel partiel était de 4,1 milliards d’euros par rapport à la revalorisation de droit commun. Ce montant équivaut à environ 31 % des 13,4 milliards de crédits de paiement proposés pour la [mission Justice](https://www.senat.fr/rap/l26-156-318/l26-156-3180.html). Cette comparaison porte sur les projets initiaux et ne démontre aucun transfert de crédits.
