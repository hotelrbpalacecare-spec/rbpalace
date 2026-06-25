import '@/assets/css/style.css';
import '@/assets/css/plugins.css';
import  "jquery";
import "@/assets/js/scripts";
// import "@/assets/js/plugins";
import Toast from "vue-toastification";
// Import the CSS or use your own!
import "vue-toastification/dist/index.css";


import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia())

app.use(Toast);
app.use(router)

app.mount('#app')
