# GPS : le Bestiaire du Lac Noir

Un GPS ne conduit pas à ta place. Il te dit dans quelle direction aller, et pourquoi. Le trajet, c'est toi qui le fais.

Les directions sont dans l'ordre. Chacune a quatre repères :

- **Cap** : ce que tu fais ;
- **Pourquoi** : le sens de cette étape ;
- **Tu y es quand** : un signe observable que tu peux vérifier toi-même ;
- **Où chercher** : la rubrique de la documentation officielle à consulter.

Tu as déjà croisé une bonne partie de ce trajet avec l'exercice du panier. Si tu es perdu·e, repense à ce que tu y as fait.

**La règle du trajet.** On installe d'abord toute la chaîne de mise en ligne, avec une page quasi vide. Ensuite, chaque direction se termine de la même façon : *un commit, un envoi, une vérification en ligne*. Tu ne découvres jamais un problème de déploiement le dernier jour.

---

## Direction 0 — Repérer le terrain

**Cap** : ouvre `template.html` dans ton navigateur. Prends une feuille. Dessine les deux écrans. Entoure ce qui se répète, ce qui change quand on clique, et ce qui est partagé entre les deux écrans.

**Pourquoi** : avant de construire, on regarde la carte. Un bon découpage se prépare sur papier.

**Tu y es quand** : tu peux lister (1) les deux écrans, qui seront deux routes, (2) les blocs qui se répètent, (3) les informations qui décrivent un monstre, (4) les chiffres du résumé qui se déduisent d'autres données.

**Où chercher** : rien à chercher ici. Observe.

---

## Partie A — L'environnement

## Direction 1 — Un projet versionné, en local

**Cap** : crée un nouveau projet avec l'outil de génération officiel, avec un gestionnaire de paquets. Vérifie que la page de départ s'affiche en local. Initialise le suivi de versions et décide de ce qui ne doit **pas** être suivi (les dépendances, le dossier produit par la compilation). Fais ton premier commit.

**Pourquoi** : une base propre, vérifiée avant d'ajouter quoi que ce soit, évite de chercher un bug de départ au milieu du reste. Et un historique lisible, c'est ta mémoire de travail.

**Tu y es quand** : l'application démarre en local. L'historique montre un premier commit avec un message clair. Les dossiers inutiles n'y figurent pas.

**Où chercher** : vuejs.org (démarrage rapide), git-scm.com (les bases de Git, ignorer des fichiers).

## Direction 2 — Un dépôt distant, une branche de référence

**Cap** : crée un dépôt sur GitHub et envoie-y ton projet. Décide du rôle de ta branche principale : c'est elle qui représente « ce qui est en ligne ». Si tu travailles sur d'autres branches, décide quand et comment elles rejoignent la principale.

**Pourquoi** : le dépôt distant est ta sauvegarde, ta preuve de travail, et le point de départ de la mise en ligne automatique.

**Tu y es quand** : ton code est visible sur GitHub. Tu peux le récupérer dans un autre dossier et le faire démarrer.

**Où chercher** : docs.github.com (créer un dépôt, envoyer un projet existant), git-scm.com (branches).

## Direction 3 — La mise en ligne continue

**Cap** : relie ton dépôt à Vercel ou à Netlify (choisis, et sois prêt·e à justifier). Indique à l'hébergeur comment fabriquer ton site et où se trouve le résultat. Fais en sorte qu'un changement sur ta branche principale déclenche tout seul une nouvelle mise en ligne.

**Pourquoi** : la mise en ligne n'est pas une corvée de la dernière heure. C'est un réflexe qui te prévient dès qu'un problème apparaît.

**Tu y es quand** : tu changes un texte visible, tu l'envoies, et il apparaît à l'adresse publique sans rien faire d'autre. Tu sais où lire le journal de fabrication si ça échoue.

**Attention, piège classique** : « ça marche chez moi, mais pas en ligne ». Le serveur de l'hébergeur ne ressemble pas à ton poste : demande-toi ce qui peut différer (le nom exact des fichiers, la version de l'outillage, les fichiers absents du dépôt).

**Où chercher** : la documentation de l'hébergeur choisi (déployer un projet Vite), vite.dev (déployer un site statique).

---

## Partie B — La route 1 : le bestiaire

## Direction 4 — La première route et sa vue

**Cap** : ajoute le routeur. Déclare **une** route, celle de l'écran principal. L'écran est un composant à part entière : c'est la *vue* de cette route. Choisis un mode de navigation compatible avec un hébergement statique. Fais en sorte que la vue soit **chargée seulement quand on en a besoin**, et pas dès le démarrage. L'application racine ne garde que l'en-tête et la zone où la vue s'affiche. Place dans la vue le contenu du template, tel quel.

**Pourquoi** : une vue est une unité qu'on peut charger, tester et remplacer toute seule. Le chargement à la demande évite de faire télécharger à tout le monde ce que personne n'a encore demandé.

**Tu y es quand** : la page affiche le bestiaire en local et en ligne. Dans le résultat de la fabrication du site, ta vue est dans **son propre fichier**, distinct du fichier principal. Tu sais expliquer en une phrase quand le chargement à la demande est utile, et quand il ne l'est pas.

**Où chercher** : router.vuejs.org (premiers pas, chargement paresseux des routes, modes d'historique), vite.dev (compilation de production).

## Direction 5 — Découper la vue en composants

**Cap** : transforme les blocs répétés et les zones de la vue en composants. Pose-toi la question pour chacun : « de quoi est-il responsable ? » Ne mélange pas la mise en page et la logique. Pour l'instant, tout reste en contenu fixe.

**Pourquoi** : un bon composant fait une chose. Cela rend le code lisible, réutilisable, et facile à défendre.

**Tu y es quand** : tu peux nommer chaque composant et dire en une phrase ce dont il est responsable. Aucun ne fait « un peu de tout ». La page est identique à avant, mais le code est découpé.

**Où chercher** : vuejs.org (les composants, l'organisation de l'application).

## Direction 6 — Concevoir la mémoire commune

**Cap** : avant d'écrire du code, liste sur papier :
1. les **données** qui doivent être retenues ;
2. les **valeurs déduites** : ce qui peut se calculer à partir des données ;
3. les **gestes** : ce qu'on peut faire pour changer les données.

Pose-toi cette question : « où vit l'information *est favori* ? » Il y a plusieurs réponses défendables. Choisis-en une, et prépare-toi à expliquer pourquoi. Pose-toi aussi celle-ci : « à quel moment cette mémoire est-elle mise en place, et est-ce qu'elle dépend d'un écran chargé à la demande ? »

**Pourquoi** : c'est la décision la plus importante du défi. Si la mémoire est bien pensée, le reste devient simple. Et deux écrans chargés à des moments différents devront pourtant y accéder.

**Tu y es quand** : tu as trois listes sur papier, et tu peux expliquer pourquoi chaque élément est dans la liste où il est. Le nombre de favoris, est-ce une donnée ou une valeur déduite ? Tu sais dire pourquoi la mémoire ne doit pas vivre à l'intérieur d'un écran.

**Où chercher** : pinia.vuejs.org (concepts de base d'un store : état, valeurs calculées, actions).

## Direction 7 — Remplir la mémoire de départ

**Cap** : construis le store avec les monstres de départ du README. Pas de sauvegarde pour l'instant : on s'occupe seulement de la mémoire « vive ». Active-le au démarrage de l'application.

**Pourquoi** : une chose à la fois. Si l'affichage marche d'abord avec des données fixes, tu sauras que le reste fonctionne.

**Tu y es quand** : le store contient les six monstres, et tu peux les observer dans les outils de développement du navigateur.

**Où chercher** : pinia.vuejs.org (définir un store), vue-devtools.

## Direction 8 — Afficher le bestiaire

**Cap** : fais lire la liste directement depuis le store. Pour chaque carte, une seule information est transmise de la liste vers la carte : le monstre lui-même.

**Pourquoi** : c'est le seul passage de données qui a du sens ici, car il ne concerne qu'un seul monstre. Tout le reste est lu directement dans le store.

**Tu y es quand** : les six cartes s'affichent avec les bonnes données, et tu peux dire pourquoi une seule donnée circule entre la liste et la carte. Commit, envoi, vérification en ligne.

**Où chercher** : vuejs.org (rendu de listes, transmission de données à un composant).

## Direction 9 — Les gestes : favori et bannir

**Cap** : fais en sorte que chaque bouton appelle un geste du store, en désignant le monstre par son identifiant. Aucune information ne remonte par événement, et aucune donnée reçue n'est modifiée par la carte.

**Pourquoi** : un geste qui vit dans le store fonctionne depuis n'importe quel composant. Plus de chaîne d'événements à construire, plus de risque de se perdre.

**Tu y es quand** : tu cliques sur « favori » et tout se met à jour partout, sans rechargement. Tu cliques sur « bannir » et le monstre disparaît de la liste.

**Attention, piège classique** : quand tu récupères quelque chose du store, est-ce un lien vivant ou une photo prise à un instant ? Demande-toi aussi ce que fait ton geste de suppression : il modifie le contenu d'une liste, ou il en remplace la liste entière ?

**Où chercher** : pinia.vuejs.org (la section sur la déstructuration d'un store).

## Direction 10 — Le résumé des favoris

**Cap** : fais afficher par le résumé les valeurs déduites : le nombre de favoris, les totaux, la moyenne. Ces valeurs ne sont jamais stockées : elles se calculent à partir des données.

**Pourquoi** : une valeur stockée peut devenir fausse si on oublie de la mettre à jour. Une valeur déduite est toujours juste.

**Tu y es quand** : tu changes un favori et tous les chiffres suivent. Pense au cas particulier : que se passe-t-il quand il n'y a aucun favori ? Le résumé ne doit ni afficher « NaN » ni planter. La route 1 est terminée : commit, envoi, vérification en ligne.

**Où chercher** : vuejs.org (propriétés calculées), pinia.vuejs.org (valeurs calculées dans un store).

---

## Partie C — La route 2 : le formulaire

## Direction 11 — La deuxième route et sa vue

**Cap** : déclare la deuxième route. Sa vue est elle aussi chargée à la demande. Mets-y d'abord le formulaire du template, sans fonctionnement. Ajoute dans l'en-tête de quoi passer d'un écran à l'autre, sans recharger la page. Cet en-tête reste en dehors des vues.

**Pourquoi** : un routeur permet de passer d'un écran à l'autre sans recharger la page. Comme deux écrans ne se transmettent rien directement, c'est le store qui garde l'état commun.

**Tu y es quand** :
- tu mets un favori sur l'écran 1, tu vas sur l'écran 2 puis tu reviens : rien n'a bougé ;
- dans l'onglet « Réseau » du navigateur, le fichier de la vue 2 n'est téléchargé que la **première fois** que tu y vas ;
- en ligne, tu recharges la page directement sur l'écran 2 : elle s'affiche.

**Où chercher** : router.vuejs.org (navigation, chargement paresseux des routes, modes d'historique), developer.mozilla.org (outils de développement, onglet Réseau).

## Direction 12 — Le formulaire d'invocation

**Cap** : relie chaque champ à une information saisie. Empêche l'envoi classique du formulaire. Applique les règles du README et affiche des erreurs claires près des champs. Quand tout est valide, ajoute le monstre dans le store, puis ramène l'utilisateur·rice à l'écran 1.

**Pourquoi** : un formulaire est une porte d'entrée pour des données de l'extérieur. Il faut les vérifier avant de les laisser entrer dans ta mémoire commune.

**Tu y es quand** : un formulaire invalide n'ajoute rien, un formulaire valide ajoute un monstre qui apparaît dans le bestiaire. Pose-toi une question : comment donner à un nouveau monstre un identifiant qui ne sera jamais en double ?

**Où chercher** : vuejs.org (liaison de formulaires, gestion des événements), router.vuejs.org (navigation programmatique).

## Direction 13 — Une mémoire qui survit

**Cap** : garde l'état dans le navigateur pour qu'il survive à un rechargement. Décide ce qui doit être sauvegardé : tout, ou seulement une partie ? Prévois deux cas : un navigateur dont la mémoire est vide, et un navigateur qui contient des données d'une ancienne version.

**Pourquoi** : une application qui oublie tout au rechargement n'est pas utilisable. Mais sauvegarder sans réfléchir ouvre la porte à des données périmées. Et ta mémoire doit être prête quelle que soit la porte d'entrée, y compris quand on arrive directement sur l'écran 2.

**Tu y es quand** : tu bannis un monstre, tu invoques un autre, tu mets un favori, tu recharges : tout est là. Tu vides la mémoire du navigateur : l'application repart des monstres de départ sans planter. Tu ouvres directement l'adresse de l'écran 2 : la mémoire est la même.

**Où chercher** : developer.mozilla.org (Web Storage), pinia.vuejs.org et la documentation du plugin de persistance.

---

## Direction 14 — Dernier tour de contrôle

**Cap** : fais les scénarios suivants, un par un, **sur la version en ligne**, comme un·e utilisateur·rice qui découvre l'application.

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

## Bonus

Les pistes facultatives du README : choisis-en une, cherche dans la documentation officielle, et explique ce que tu as trouvé.

---

## Panneaux de danger

- Tu transmets de plus en plus de données entre composants : arrête-toi, relis la direction 6.
- Les boutons « marchent » mais rien ne se met à jour : tes données sont-elles un lien vivant avec le store ?
- Ça marche en local, mais la fabrication échoue en ligne : lis le journal de l'hébergeur avant de changer quoi que ce soit.
- Le site en ligne ne change pas : as-tu envoyé sur la bonne branche ?
- L'écran 2 devient blanc au rechargement en ligne : le mode de navigation est-il adapté à un hébergement statique ?
- Ta vue chargée à la demande n'a pas son propre fichier après la fabrication : comment l'as-tu déclarée ?
- Un onglet resté ouvert pendant une nouvelle mise en ligne ne parvient plus à charger un écran : les fichiers chargés à la demande ont changé de nom. Comment t'en rendrais-tu compte, et que verrait la personne ?
- Un total affiche « NaN » : que se passe-t-il quand il n'y a rien à additionner ?
- Tu ne sais plus pourquoi tu as fait un choix : tu auras du mal à le défendre. Écris-le en une phrase.

---

## Annexe : plan des routes et des composants

Le schéma `schema-composants.png` (ou `.svg`) montre les routes, les vues chargées à la demande, les composants et la mémoire commune. À consulter **après** les directions 4 à 6, pas avant : le but est que tu fasses ton propre découpage, puis que tu compares.

| Élément | Rôle (en une phrase) | Reçoit | Parle à la mémoire | Chargé |
|---|---|---|---|---|
| App (App.vue) | Racine : en-tête, navigation, zone de la vue | rien | non | au démarrage |
| Routeur | Associe chaque adresse à une vue | — | non | au démarrage |
| Mémoire commune (store) | Données, valeurs déduites, gestes | — | — | au démarrage |
| Vue Bestiaire (route `/`) | Écran principal, assemble ses composants | rien | non | **à la demande** |
| Liste (CreaturesList) | Parcourt les créatures et les confie aux cartes | rien | lit la liste | avec sa vue |
| Carte (CreatureCard × n) | Montre une créature, offre favori et bannir | **une** créature | geste : basculer favori, bannir | avec sa vue |
| Panneau (FavoritesAside) | Liste les favoris (ou « vide »), affiche nombre, totaux, moyenne | rien | lit favoris et valeurs calculées | avec sa vue |
| Vue Invocation (route `/invoquer`) | Écran du formulaire | rien | non | **à la demande** |
| Formulaire (InvocationForm) | Saisie, règles, erreurs, ajout | rien | geste : invoquer | avec sa vue |

**À vérifier sur ton propre plan**
- Les données descendent d'**un seul niveau**, uniquement pour afficher.
- **Aucun événement** ne remonte vers un parent : les gestes vont directement à la mémoire.
- Les totaux sont **calculés** dans la mémoire, jamais saisis ni recopiés.
- Les deux écrans ne se parlent jamais : ils passent par la mémoire commune.
- La mémoire est installée **au démarrage**, jamais à l'intérieur d'une vue chargée à la demande.
