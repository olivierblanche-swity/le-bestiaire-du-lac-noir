import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

// Installer le routeur avant de monter l'application rend RouterView disponible.
createApp(App).use(router).mount('#app')
