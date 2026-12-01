import { createRouter, createWebHashHistory } from "vue-router";
// Les noms sont utilisés par Header et InvocationForm pour naviguer sans écrire les chemins.
// Le routeur choisit la vue ; Pinia garde les données quand cette vue change.

const router = createRouter({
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
      path: "/:pathMatch(.*)*", // :pathMatch(.*)* = pour accepter tout dans l url apres le / 
      name: "not-found",
      component: () => import("../views/NotFoundView.vue"),
    },
  ],
});

export default router;
