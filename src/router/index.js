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
    {
      path: '/invoquer',
      name: 'invocation',
      // Le formulaire est téléchargé seulement à la première visite de sa route.
      component: () => import('../views/InvocationView.vue'),
    },
  ],
})

export default router
