# GPS : le Bestiaire du Lac Noir

Un GPS ne conduit pas à ta place. Il te dit dans quelle direction aller, et pourquoi. Le trajet, c'est toi qui le fais.

Ce trajet est découpé en **commits**. Un commit, c'est une petite étape terminée : l'application fonctionne, tu le sais, et tu peux le raconter en une phrase. Tu avances lentement, une idée à la fois, et ton historique Git devient le journal de ton travail.

## La règle du trajet

Après chaque étape : **un commit, un envoi, une vérification en ligne.**

- Tout se passe sur la branche principale (`main`). On n'a pas encore travaillé avec des branches : une suite de commits bien rangés suffit.
- On installe d'abord toute la chaîne de mise en ligne avec un projet quasi vide. Tu ne découvres jamais un problème de déploiement le dernier jour.
- **Un commit = une idée.** Si ton message de commit a besoin de « et » pour se raconter, il y avait probablement deux commits.
- **Un commit ne casse pas ce qui marchait.** Après chaque commit, l'application démarre et la version en ligne reste utilisable.
- **Un message de commit se lit sans le code.** Quelqu'un d'autre doit comprendre ce que tu as fait en lisant seulement la liste des messages. Choisis une manière d'écrire et garde-la du début à la fin (par exemple : un verbe qui dit l'action, puis ce qui change).

## Comment lire chaque étape

- **Cap** : ce que tu fais ;
- **Pourquoi** : le sens de cette étape ;
- **Tu y es quand** : un signe observable que tu peux vérifier toi-même ;
- **Où chercher** : la rubrique de la documentation officielle à consulter ;
- **Commit** : l'idée que ton message doit raconter. Le texte exact, c'est toi qui le choisis.

Tu as déjà croisé une bonne partie de ce trajet avec l'exercice du panier. Si tu es perdu·e, repense à ce que tu y as fait.

## Ta progression

- [ ] Étape 0 : repérer le terrain (sans commit)
- [ ] Commit 1 : le projet vierge, versionné en local
- [ ] Commit 2 : le dépôt sur GitHub
- [ ] Commit 3 : la mise en ligne continue
- [ ] Commit 4 : le décor
- [ ] Commit 5 : la première route et sa vue
- [ ] Commit 6 : le découpage en composants
- [ ] Étape de conception : la mémoire commune (sans commit)
- [ ] Commit 7 : la mémoire de départ
- [ ] Commit 8 : l'affichage du bestiaire
- [ ] Commit 9 : favori et bannir
- [ ] Commit 10 : le résumé des favoris
- [ ] Commit 11 : la deuxième route et sa vue
- [ ] Commit 12 : le formulaire d'invocation
- [ ] Commit 13 : la mémoire qui survit
- [ ] Étape 14 : dernier tour de contrôle

---

## Étape 0 — Repérer le terrain (sans commit)

**Cap** : ouvre `template.html` dans ton navigateur. Prends une feuille. Dessine les deux écrans. Entoure ce qui se répète, ce qui change quand on clique, et ce qui est partagé entre les deux écrans.

**Pourquoi** : avant de construire, on regarde la carte. Un bon découpage se prépare sur papier.

**Tu y es quand** : tu peux lister (1) les deux écrans, qui seront deux routes, (2) les blocs qui se répètent, (3) les informations qui décrivent un monstre, (4) les chiffres du résumé qui se déduisent d'autres données.

**Où chercher** : rien à chercher ici. Observe.

---

## Partie A — L'environnement : du projet vierge à la mise en ligne

## Commit 1 — Le projet vierge, versionné en local

**Cap** : crée un nouveau projet avec l'outil de génération officiel, avec un gestionnaire de paquets. Vérifie que la page de départ s'affiche en local. Initialise le suivi de versions et décide de ce qui ne doit **pas** être suivi (les dépendances, le dossier produit par la compilation). Ne modifie encore rien au projet : fais le *commit initial*.

**Pourquoi** : une base propre, vérifiée avant d'ajouter quoi que ce soit, évite de chercher un bug de départ au milieu du reste. Si plus tard tout se casse, tu sais exactement où revenir.

**Tu y es quand** : l'application démarre en local. L'historique montre un seul commit, le commit initial. Les dossiers inutiles n'y figurent pas.

**Commit** : « le projet de départ, tel que généré ».

**Où chercher** : vuejs.org (démarrage rapide), git-scm.com (les bases de Git, ignorer des fichiers).

## Commit 2 — Le dépôt sur GitHub

**Cap** : crée un dépôt sur GitHub et envoie-y ton projet, sur la branche principale. Cette branche représente désormais « ce qui est en ligne ». Il n'y aura pas d'autre branche dans ce défi.

**Pourquoi** : le dépôt distant est ta sauvegarde, ta preuve de travail, et le point de départ de la mise en ligne automatique.

**Tu y es quand** : ton code est visible sur GitHub, avec le même historique qu'en local. Tu peux le récupérer dans un autre dossier et le faire démarrer.

**Commit** : ici, pas de nouveau commit : c'est l'*envoi* du commit 1. Si tu as ajouté un fichier de présentation du projet, il a son propre commit, avec son propre message.

**Où chercher** : docs.github.com (créer un dépôt, envoyer un projet existant), git-scm.com (dépôts distants).

## Commit 3 — La mise en ligne continue

**Cap** : relie ton dépôt à Vercel ou à Netlify (choisis, et sois prêt·e à justifier). Indique à l'hébergeur comment fabriquer ton site et où se trouve le résultat. Vérifie que la page de départ est en ligne. Puis change un texte visible de cette page, fais un commit, envoie-le, et regarde-le apparaître en ligne sans rien faire d'autre.

**Pourquoi** : la mise en ligne n'est pas une corvée de la dernière heure. C'est un réflexe qui te prévient dès qu'un problème apparaît. Ce premier changement prouve que la chaîne entière fonctionne : poste → dépôt → hébergeur → adresse publique.

**Tu y es quand** : le texte modifié est visible à l'adresse publique, après un simple envoi. Tu sais où lire le journal de fabrication si ça échoue.

**Commit** : « le texte de départ remplacé par le titre du bestiaire ».

**Attention, piège classique** : « ça marche chez moi, mais pas en ligne ». Le serveur de l'hébergeur ne ressemble pas à ton poste : demande-toi ce qui peut différer (le nom exact des fichiers, la version de l'outillage, les fichiers absents du dépôt).

**Où chercher** : la documentation de l'hébergeur choisi (déployer un projet Vite), vite.dev (déployer un site statique).

## Commit 4 — Le décor

**Cap** : ajoute la bibliothèque de mise en forme demandée par le README. Fais disparaître le contenu de démonstration. Mets en place l'ambiance de base de l'application : fond, couleurs, polices, titre. Rien d'autre.

**Pourquoi** : la mise en forme fait partie de la chaîne de fabrication. Si elle se comporte mal en ligne, il vaut mieux le savoir maintenant, pas quand l'application sera finie.

**Tu y es quand** : la page en ligne a l'ambiance du template. Le contenu de démonstration est parti. Tu sais dire où la bibliothèque est branchée dans ton projet.

**Commit** : « le décor de l'application en place ».

**Où chercher** : la documentation de la bibliothèque de mise en forme (installation avec l'outil de compilation que tu utilises).

---

## Partie B — La route 1 : le bestiaire

## Commit 5 — La première route et sa vue

**Cap** : ajoute le routeur. Déclare **une** route, celle de l'écran principal. L'écran est un composant à part entière : c'est la *vue* de cette route. Choisis un mode de navigation compatible avec un hébergement statique. Fais en sorte que la vue soit **chargée seulement quand on en a besoin**, et pas dès le démarrage. L'application racine ne garde que l'en-tête et la zone où la vue s'affiche. Place dans la vue le contenu du template, tel quel.

**Pourquoi** : une vue est une unité qu'on peut charger, tester et remplacer toute seule. Le chargement à la demande évite de faire télécharger à tout le monde ce que personne n'a encore demandé.

**Tu y es quand** : la page affiche le bestiaire en local et en ligne. Dans le résultat de la fabrication du site, ta vue est dans **son propre fichier**, distinct du fichier principal. Tu sais expliquer en une phrase quand le chargement à la demande est utile, et quand il ne l'est pas.

**Commit** : « le routeur en place, avec la vue du bestiaire chargée à la demande ».

**Où chercher** : router.vuejs.org (premiers pas, chargement paresseux des routes, modes d'historique), vite.dev (compilation de production).

## Commit 6 — Découper la vue en composants

**Cap** : transforme les blocs répétés et les zones de la vue en composants. Pose-toi la question pour chacun : « de quoi est-il responsable ? » Ne mélange pas la mise en page et la logique. Pour l'instant, tout reste en contenu fixe.

**Pourquoi** : un bon composant fait une chose. Cela rend le code lisible, réutilisable, et facile à défendre.

**Tu y es quand** : tu peux nommer chaque composant et dire en une phrase ce dont il est responsable. Aucun ne fait « un peu de tout ». La page est identique à avant, mais le code est découpé.

**Commit** : « la vue découpée en composants, sans changement visible ». Si tu découpes beaucoup, un commit par groupe de composants est tout à fait raisonnable.

**Où chercher** : vuejs.org (les composants, l'organisation de l'application).

## Étape de conception — La mémoire commune (sans commit)

**Cap** : avant d'écrire du code, liste sur papier :
1. les **données** qui doivent être retenues ;
2. les **valeurs déduites** : ce qui peut se calculer à partir des données ;
3. les **gestes** : ce qu'on peut faire pour changer les données.

Pose-toi cette question : « où vit l'information *est favori* ? » Il y a plusieurs réponses défendables. Choisis-en une, et prépare-toi à expliquer pourquoi. Pose-toi aussi celle-ci : « à quel moment cette mémoire est-elle mise en place, et est-ce qu'elle dépend d'un écran chargé à la demande ? »

**Pourquoi** : c'est la décision la plus importante du défi. Si la mémoire est bien pensée, le reste devient simple. Et deux écrans chargés à des moments différents devront pourtant y accéder.

**Tu y es quand** : tu as trois listes sur papier, et tu peux expliquer pourquoi chaque élément est dans la liste où il est. Le nombre de favoris, est-ce une donnée ou une valeur déduite ? Tu sais dire pourquoi la mémoire ne doit pas vivre à l'intérieur d'un écran.

**Où chercher** : pinia.vuejs.org (concepts de base d'un store : état, valeurs calculées, actions).

## Commit 7 — La mémoire de départ

**Cap** : construis le store avec les monstres de départ du README. Pas de sauvegarde pour l'instant : on s'occupe seulement de la mémoire « vive ». Active-le au démarrage de l'application.

**Pourquoi** : une chose à la fois. Si l'affichage marche d'abord avec des données fixes, tu sauras que le reste fonctionne.

**Tu y es quand** : le store contient les six monstres, et tu peux les observer dans les outils de développement du navigateur. À l'écran, rien n'a changé : c'est normal.

**Commit** : « la mémoire commune créée avec les six monstres de départ ».

**Où chercher** : pinia.vuejs.org (définir un store), vue-devtools.

## Commit 8 — L'affichage du bestiaire

**Cap** : fais lire la liste directement depuis le store. Pour chaque carte, une seule information est transmise de la liste vers la carte : le monstre lui-même.

**Pourquoi** : c'est le seul passage de données qui a du sens ici, car il ne concerne qu'un seul monstre. Tout le reste est lu directement dans le store.

**Tu y es quand** : les six cartes s'affichent avec les bonnes données, et tu peux dire pourquoi une seule donnée circule entre la liste et la carte.

**Commit** : « le bestiaire affiché à partir de la mémoire commune ».

**Où chercher** : vuejs.org (rendu de listes, transmission de données à un composant).

## Commit 9 — Favori et bannir

**Cap** : fais en sorte que chaque bouton appelle un geste du store, en désignant le monstre par son identifiant. Aucune information ne remonte par événement, et aucune donnée reçue n'est modifiée par la carte. Tu peux faire un commit par geste.

**Pourquoi** : un geste qui vit dans le store fonctionne depuis n'importe quel composant. Plus de chaîne d'événements à construire, plus de risque de se perdre.

**Tu y es quand** : tu cliques sur « favori » et tout se met à jour partout, sans rechargement. Tu cliques sur « bannir » et le monstre disparaît de la liste.

**Commit** : un message par geste, par exemple « le geste favori branché » puis « le geste bannir branché ».

**Attention, piège classique** : quand tu récupères quelque chose du store, est-ce un lien vivant ou une photo prise à un instant ? Demande-toi aussi ce que fait ton geste de suppression : il modifie le contenu d'une liste, ou il en remplace la liste entière ?

**Où chercher** : pinia.vuejs.org (la section sur la déstructuration d'un store).

## Commit 10 — Le résumé des favoris

**Cap** : fais afficher par le résumé les valeurs déduites : le nombre de favoris, les totaux, la moyenne. Ces valeurs ne sont jamais stockées : elles se calculent à partir des données.

**Pourquoi** : une valeur stockée peut devenir fausse si on oublie de la mettre à jour. Une valeur déduite est toujours juste.

**Tu y es quand** : tu changes un favori et tous les chiffres suivent. Pense au cas particulier : que se passe-t-il quand il n'y a aucun favori ? Le résumé ne doit ni afficher « NaN » ni planter. **La route 1 est terminée.**

**Commit** : « le résumé des favoris, calculé à partir des données ».

**Où chercher** : vuejs.org (propriétés calculées), pinia.vuejs.org (valeurs calculées dans un store).

---

## Partie C — La route 2 : le formulaire

## Commit 11 — La deuxième route et sa vue

**Cap** : déclare la deuxième route. Sa vue est elle aussi chargée à la demande. Mets-y d'abord le formulaire du template, sans fonctionnement. Ajoute dans l'en-tête de quoi passer d'un écran à l'autre, sans recharger la page. Cet en-tête reste en dehors des vues.

**Pourquoi** : un routeur permet de passer d'un écran à l'autre sans recharger la page. Comme deux écrans ne se transmettent rien directement, c'est le store qui garde l'état commun.

**Tu y es quand** :
- tu mets un favori sur l'écran 1, tu vas sur l'écran 2 puis tu reviens : rien n'a bougé ;
- dans l'onglet « Réseau » du navigateur, le fichier de la vue 2 n'est téléchargé que la **première fois** que tu y vas ;
- en ligne, tu recharges la page directement sur l'écran 2 : elle s'affiche.

**Commit** : « la deuxième route, avec la vue du formulaire (sans fonctionnement) ».

**Où chercher** : router.vuejs.org (navigation, chargement paresseux des routes, modes d'historique), developer.mozilla.org (outils de développement, onglet Réseau).

## Commit 12 — Le formulaire d'invocation

**Cap** : relie chaque champ à une information saisie. Empêche l'envoi classique du formulaire. Applique les règles du README et affiche des erreurs claires près des champs. Quand tout est valide, ajoute le monstre dans le store, puis ramène l'utilisateur·rice à l'écran 1.

**Pourquoi** : un formulaire est une porte d'entrée pour des données de l'extérieur. Il faut les vérifier avant de les laisser entrer dans ta mémoire commune.

**Tu y es quand** : un formulaire invalide n'ajoute rien, un formulaire valide ajoute un monstre qui apparaît dans le bestiaire. Pose-toi une question : comment donner à un nouveau monstre un identifiant qui ne sera jamais en double ?

**Commit** : un par idée, par exemple « les champs reliés », « les règles de validation et leurs erreurs », « l'invocation ajoute le monstre au bestiaire ».

**Où chercher** : vuejs.org (liaison de formulaires, gestion des événements), router.vuejs.org (navigation programmatique).

## Commit 13 — La mémoire qui survit

**Cap** : garde l'état dans le navigateur pour qu'il survive à un rechargement. Décide ce qui doit être sauvegardé : tout, ou seulement une partie ? Prévois deux cas : un navigateur dont la mémoire est vide, et un navigateur qui contient des données d'une ancienne version.

**Pourquoi** : une application qui oublie tout au rechargement n'est pas utilisable. Mais sauvegarder sans réfléchir ouvre la porte à des données périmées. Et ta mémoire doit être prête quelle que soit la porte d'entrée, y compris quand on arrive directement sur l'écran 2.

**Tu y es quand** : tu bannis un monstre, tu invoques un autre, tu mets un favori, tu recharges : tout est là. Tu vides la mémoire du navigateur : l'application repart des monstres de départ sans planter. Tu ouvres directement l'adresse de l'écran 2 : la mémoire est la même.

**Commit** : « la mémoire sauvegardée dans le navigateur, avec un retour aux valeurs de départ si elle est vide ou périmée ».

**Où chercher** : developer.mozilla.org (Web Storage), pinia.vuejs.org et la documentation du plugin de persistance.

---

## Étape 14 — Dernier tour de contrôle

**Cap** : fais les scénarios suivants, un par un, **sur la version en ligne**, comme un·e utilisateur·rice qui découvre l'application. Si tu corriges quelque chose, c'est un commit de plus, avec son message.

- [ ] Premier lancement avec une mémoire vide
- [ ] Mettre les créatures n° 1 et n° 2 en favoris : les chiffres du résumé sont justes (2, 95, 30, 15.0)
- [ ] Retirer un favori depuis la carte, puis depuis le résumé
- [ ] Bannir un monstre qui est en favori
- [ ] Retirer tous les favoris : aucun « NaN »
- [ ] Invoquer un monstre valide, puis un monstre invalide
- [ ] Recharger sur chaque écran
- [ ] Naviguer entre les deux écrans sans perdre l'état
- [ ] Onglet « Réseau » : le fichier de l'écran 2 n'arrive qu'à la première visite
- [ ] Le dernier commit de la branche principale correspond bien à ce qui est en ligne
- [ ] La liste des messages de commit se lit comme l'histoire du projet, du premier au dernier

**Pourquoi** : on découvre vite les bugs quand on joue les scénarios vraiment, pas quand on suppose que « ça marche ».

**Tu y es quand** : tous les scénarios passent. Ensuite, prépare-toi à répondre à voix haute :
- Que se passe-t-il entre mon envoi sur GitHub et l'apparition du changement en ligne ?
- Pourquoi les vues sont-elles chargées à la demande, et pas la mémoire commune ?
- Pourquoi les calculs du résumé sont-ils dans le store ?
- Où vit l'information « est favori », et pourquoi ce choix ?
- Que se passe-t-il quand j'ajoute un monstre depuis l'écran 2 ?
- Pourquoi le routeur n'a-t-il pas besoin de transmettre de données entre les écrans ?
- Que se passe-t-il au rechargement ? D'où viennent les données ?
- Si je te demande d'ajouter un tri par attaque, où tu le mets ?
- Parmi tes commits, lequel est le plus important, et pourquoi ?

## Bonus

Les pistes facultatives du README : choisis-en une, cherche dans la documentation officielle, et explique ce que tu as trouvé. Un bonus, c'est une nouvelle série de commits, **après** que tout l'obligatoire est en ligne et vérifié.

---

## Panneaux de danger

- Tu transmets de plus en plus de données entre composants : arrête-toi, relis l'étape de conception de la mémoire.
- Les boutons « marchent » mais rien ne se met à jour : tes données sont-elles un lien vivant avec le store ?
- Ça marche en local, mais la fabrication échoue en ligne : lis le journal de l'hébergeur avant de changer quoi que ce soit.
- Le site en ligne ne change pas : as-tu envoyé sur la bonne branche ?
- L'écran 2 devient blanc au rechargement en ligne : le mode de navigation est-il adapté à un hébergement statique ?
- Ta vue chargée à la demande n'a pas son propre fichier après la fabrication : comment l'as-tu déclarée ?
- Un onglet resté ouvert pendant une nouvelle mise en ligne ne parvient plus à charger un écran : les fichiers chargés à la demande ont changé de nom. Comment t'en rendrais-tu compte, et que verrait la personne ?
- Un total affiche « NaN » : que se passe-t-il quand il n'y a rien à additionner ?
- Tes messages de commit disent « update », « ça marche » ou « fix » : dans un mois, comprendras-tu ce que tu as fait ? Quelqu'un d'autre le comprendrait-il ?
- Ton commit regroupe une demi-journée de travail : tu as sauté des étapes. Reviens au dernier état qui marchait et recommence plus petit.
- Tu ne sais plus pourquoi tu as fait un choix : tu auras du mal à le défendre. Écris-le en une phrase.

---

## Annexe : plan des routes et des composants

Le schéma `schema-composants.png` (ou `.svg`) montre les routes, les vues chargées à la demande, les composants et la mémoire commune. À consulter **après** les commits 5 et 6 (la première route et le découpage), pas avant : le but est que tu fasses ton propre découpage, puis que tu compares.

| Élément | Rôle (en une phrase) | Reçoit | Parle à la mémoire | Chargé |
|---|---|---|---|---|
| App (App.vue) | Racine : en-tête, zone de la vue, pied de page | rien | non | au démarrage |
| En-tête (AppHeader) | Navigation entre les écrans (+ nombre de favoris : bonus) | rien | lit le nombre de favoris (bonus) | au démarrage |
| Routeur | Associe chaque adresse à une vue | — | non | au démarrage |
| Mémoire commune (store) | Données, valeurs déduites, gestes | — | — | Pinia au démarrage, store créé à sa première utilisation |
| Vue Bestiaire (route `/`) | Écran principal, assemble ses composants | rien | non | **à la demande** |
| Liste (CreaturesList) | Parcourt les créatures visibles et les confie aux cartes | rien | lit la liste | avec sa vue |
| Barre filtre et tri (CreaturesToolbar, bonus) | Choisir un type, un tri | rien | écrit le filtre et le tri | avec sa vue |
| Carte (CreatureCard × n) | Montre une créature, offre favori et bannir | **une** créature | geste : basculer favori, bannir | avec sa vue |
| Panneau (FavoritesAside) | Liste les favoris (ou « vide »), affiche nombre, totaux, moyenne | rien | lit favoris et valeurs calculées | avec sa vue |
| Vue Invocation (route `/invoquer`) | Écran du formulaire | rien | non | **à la demande** |
| Formulaire (InvocationForm) | Saisie, règles, erreurs, ajout | rien | geste : invoquer | avec sa vue |
| Vue Introuvable (bonus) | Page affichée pour une adresse inconnue | rien | non | **à la demande** |

**À vérifier sur ton propre plan**
- Les données descendent d'**un seul niveau**, uniquement pour afficher.
- **Aucun événement** ne remonte vers un parent : les gestes vont directement à la mémoire.
- Les totaux sont **calculés** dans la mémoire, jamais saisis ni recopiés.
- Les deux écrans ne se parlent jamais : ils passent par la mémoire commune.
- Pinia est installé **au démarrage**, jamais à l'intérieur d'une vue chargée à la demande : la mémoire est partagée par toutes les vues.
