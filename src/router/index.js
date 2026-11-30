// Routes prêtes pour la future configuration de Vue Router.
// À faire : createRouter avec createWebHashHistory, puis app.use(router) dans main.js.
export const routes = [
  {
    path: '/',
    component: () => import('../views/BestiaryView.vue'),
  },
  {
    path: '/invoquer',
    component: () => import('../views/InvocationView.vue'),
  },
]
