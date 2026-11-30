import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { useBestiaryStore } from './stores/bestiary'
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
