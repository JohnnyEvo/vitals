import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { i18n } from './plugins/i18n'
import { router } from './plugins/router'
import { createPinia } from 'pinia'

const app = createApp(App)

app.use(i18n)
app.use(router)
app.use(createPinia())

app.mount('#app')
