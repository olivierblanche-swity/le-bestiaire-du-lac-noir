# Adresse du site

https://le-bestiaire-du-lac-noir.vercel.app/#/

# Github

https://github.com/olivierblanche-swity/le-bestiaire-du-lac-noir

# Défi : le Bestiaire du Lac Noir

UE « Framework côté client » (75 34 71 U32 D1) — EAFC Charlemagne — Évaluation
Session : ⏳ À compléter · Durée : ⏳ À compléter · Remise : ⏳ À compléter

## Le défi

Tu es archiviste d'un cinéma de quartier qui ne projette, depuis les années 50, que des films d'épouvante. Dans la cave, un vieux registre : le Bestiaire du Lac Noir, où dorment les créatures les plus cool et les plus effrayantes de la séance de minuit. Ton travail : en faire une application Vue où l'on consulte les créatures, où l'on choisit ses favoris, et où l'on peut en invoquer de nouvelles.

Tu as déjà fait le même genre de travail avec le panier. Ici, le décor change, pas la façon de raisonner.

## Ce que tu reçois

| Fichier | À quoi il sert |
|---|---|
| `template.html` | Une page statique, sans logique, dans l'esprit des affiches de films d'épouvante d'antan. Elle contient les deux écrans. C'est à toi de la transformer en application Vue. |
| `GPS.md` | Les directions successives, expliquées avec des concepts, sans code. |
| `README.md` | Ce fichier : le cahier des charges et les règles. |

## Ce qu'il faut construire

### Obligatoire

- [ ] **Écran 1, le bestiaire** : la liste des monstres, affichée sous forme de cartes (nom, type, légende, PV, attaque, défense).
- [ ] **Favoris** : un bouton sur chaque carte ajoute ou retire le monstre des favoris. L'état est visible sur la carte.
- [ ] **Bannir** : un bouton supprime un monstre du bestiaire. Si ce monstre était favori, il disparaît aussi des favoris.
- [ ] **Résumé des favoris** : la liste des favoris, avec le nombre de favoris, le total des PV, le total des attaques et l'attaque moyenne. Chaque ligne permet de retirer un favori.
- [ ] **Écran 2, le formulaire** : on invoque un nouveau monstre, qui apparaît ensuite dans le bestiaire.
- [ ] **Deux routes** : une par écran, avec une barre de navigation visible sur les deux.
- [ ] **Mémoire durable** : après un rechargement de la page, rien n'est perdu (monstres, favoris, monstres invoqués ou bannis).
- [ ] **Application en ligne**, accessible à une adresse que tu remets.

### Facultatif (degré de maîtrise 4)

Ces pistes demandent de chercher dans la documentation officielle des notions qui n'ont pas été vues en classe :

- un filtre par type de monstre ;
- un tri (par attaque, par PV…) ;
- le nombre de favoris affiché dans la barre de navigation ;
- une page « introuvable » pour une adresse inconnue ;
- une transition animée entre les deux écrans ;
- une confirmation avant de bannir.

Tu peux aussi proposer ta propre idée : explique-la au chargé de cours.

## Les règles de l'application

- **Attaque moyenne** : elle vaut 0 s'il n'y a aucun favori, et s'affiche avec une décimale (exemple : `15.0`).
- **Aucun favori** : le résumé affiche un message encourageant à la place de la liste.
- **Formulaire** :
  - le nom est obligatoire (2 à 30 caractères) ;
  - le type se choisit dans la liste : Lac, Marais, Spectre, Bête, Savant ;
  - PV : un nombre entre 1 et 200 ;
  - attaque et défense : un nombre entre 0 et 50 ;
  - la légende est facultative (80 caractères maximum) ;
  - une erreur s'affiche clairement près du champ concerné, et le monstre n'est pas créé tant que le formulaire n'est pas valide ;
  - une fois créé, on revient automatiquement à l'écran 1.
- **Identifiants** : chaque monstre a un identifiant unique, y compris ceux qu'on invoque.

## Les monstres de départ

| id | Nom | Type | PV | ATK | DEF | Légende |
|---|---|---|---|---|---|---|
| 1 | La Chose des roseaux | Marais | 40 | 12 | 6 | Ça bruisse dans les roseaux. Et ce n'est pas le vent. |
| 2 | Le Veilleur du phare | Spectre | 55 | 18 | 4 | Son faisceau balaie le lac. Il cherche quelqu'un. |
| 3 | L'Écailleux du lac noir | Lac | 80 | 25 | 15 | Venue des profondeurs, elle n'a jamais pardonné aux baigneurs. |
| 4 | La Momie du grenier | Spectre | 35 | 15 | 20 | Enroulée de bandelettes, elle attend dans la poussière. |
| 5 | Le Loup-garou du brouillard | Bête | 120 | 22 | 18 | On l'entend hurler quand la brume monte du marais. |
| 6 | Le Savant maudit | Savant | 70 | 30 | 10 | Il voulait réveiller les morts. Il a réveillé pire. |

Au premier lancement, aucun monstre n'est en favori. Pour vérifier tes calculs : si tu mets les créatures n° 1 et n° 2 en favoris, tu dois lire 2 favoris, 95 PV, 30 d'attaque totale et 15.0 d'attaque moyenne.

Toutes les créatures sont inventées pour ce défi, dans l'esprit des films de monstres d'autrefois.

## Contraintes techniques

- Vue 3, Composition API, composants monofichiers (`.vue`). Pas d'Options API.
- Projet créé avec Vite et un gestionnaire de paquets (npm ou yarn).
- Un store pour les données partagées : Pinia.
- Deux routes avec Vue Router, en mode « hash » (les adresses contiennent un `#`), pour que l'application fonctionne sur un hébergement statique. Chaque vue est chargée à la demande (chargement paresseux), pas au démarrage.
- Mémoire durable : à la main ou avec le plugin de persistance de Pinia, au choix. Tu dois pouvoir expliquer ton choix.
- Mise en forme : Tailwind, comme dans le template. Aucune autre bibliothèque de composants.
- Projet versionné avec Git et publié sur GitHub, avec des messages de commit lisibles par quelqu'un d'autre.
- Documentation officielle d'abord : vuejs.org, pinia.vuejs.org, router.vuejs.org, developer.mozilla.org.

## Mise en ligne

Hébergement : Vercel ou Netlify, au choix, relié à ta branche principale : chaque envoi met le site à jour tout seul. Date de remise : ⏳ À compléter. Tu remets l'adresse de l'application en ligne et l'adresse du dépôt.

Avant de remettre : recharge la page sur l'écran 2 directement en ligne, et vérifie que le dernier commit de ta branche principale est bien ce qui est en ligne. Si tout fonctionne, c'est bon.

## Comment tu es évalué·e

Le défi est évalué avec la grille de l'UE. Ce que ça veut dire ici :

| Critère | Ce qui sera regardé |
|---|---|
| AA1 [A] | L'application est en ligne. |
| AA1 [B] | Toutes les fonctionnalités obligatoires ci-dessus marchent. |
| AA1 [C] | L'application est faite en Vue, avec des composants dynamiques. |
| AA1 [D] | Un store permet l'accès aux données. |
| AA1 [E] | Tu peux défendre ton code et le modifier à la demande. |
| DM1 | Les composants sont découpés logiquement, chacun a une responsabilité claire, le store est bien conçu. |
| DM2 | Fichiers de production optimisés, projet versionné, mise en ligne automatique. |
| DM3 | Code lisible, commits partageables. |
| DM4 | Les fonctionnalités facultatives marchent. |

Un seul critère de l'AA1 non validé empêche la réussite. Les degrés de maîtrise ne comptent que si tout l'AA1 est acquis.

## Règles du jeu

- Tu peux utiliser Internet, la documentation et l'IA. Ce qui est évalué, c'est ta compréhension : tu dois pouvoir expliquer chaque choix et modifier ton code sur demande.
- Ce que tu remets doit être ton travail.

# Adresse du site

https://le-bestiaire-du-lac-noir.vercel.app/#/