import { createApp } from 'vue'
// Point d’entrée : Pinia et restauration du bestiaire précèdent le chargement des vues.
// Parcours des données : composants -> components/UseBestiary.vue -> utils/bestiaryStorage.js.
import { createPinia } from 'pinia'
import App from './App.vue'
import { useBestiaryStore } from './components/UseBestiary.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
const pinia = createPinia()

// Pinia est partagé par toutes les vues, même celles chargées à la demande.
app.use(pinia)
// Créer la mémoire dès le démarrage, sans dépendre de la première vue visitée.
useBestiaryStore(pinia)

app.use(router)
app.mount('#app')
