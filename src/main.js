import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// PrimeVue imports
import PrimeVue from 'primevue/config'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

// Import firebase initialization
import './firebase/init'

// Create Vue app
const vueApp = createApp(App)

// Register PrimeVue components
vueApp.use(PrimeVue)
vueApp.component('DataTable', DataTable)
vueApp.component('Column', Column)

// Use router
vueApp.use(router)

// Mount the app
vueApp.mount('#app')