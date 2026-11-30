import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Le chemin après # reste côté navigateur : aucun réglage serveur nécessaire.
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiary',
      // import() charge la vue à la demande et crée un fichier séparé au build.
      component: () => import('../views/BestiaryView.vue'),
    },
  ],
})

export default router
