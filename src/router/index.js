import { createRouter, createWebHashHistory } from "vue-router";
// Les noms sont utilisés par Header et InvocationForm pour naviguer sans écrire les chemins.
// Le routeur choisit la vue ; Pinia garde les données quand cette vue change.

const router = createRouter({
  // Chaque route associe path (adresse), name (nom utilisé dans le code) et component (vue).
  // Le chemin après # reste côté navigateur : aucun réglage serveur nécessaire.
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "bestiary",
      // import() charge la vue à la demande et crée un fichier séparé au build.
      component: () => import("../views/BestiaryView.vue"),
    },
    {
      path: "/invoquer",
      name: "invocation",
      // Le formulaire est téléchargé seulement à la première visite de sa route.
      component: () => import("../views/InvocationView.vue"),
    },
    {
      // Cette route de secours correspond aux adresses qui ne correspondent pas aux routes précédentes.
      path: "/:pathMatch(.*)*", // :pathMatch(.*)* accepte le reste du chemin, même avec plusieurs /.
      name: "not-found",
      component: () => import("../views/NotFoundView.vue"),
    },
  ],
});

// main.js importe ce routeur pour l'installer dans l'application.
export default router;
