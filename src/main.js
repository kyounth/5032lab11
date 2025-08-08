// import './assets/main.css'
// import '@/assets/style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import  db  from './firebase/init.js'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
// import DataTable from 'primevue/datatable'
// import Column from 'primevue/Column'

createApp(App).use(router).mount('#app')

const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura } })
app.use(router)

// app.component('DataTable', DataTable)
// app.component('Column', Column)



// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCBUMl8Gziup5MwdqapiW5KDgvXrJiFTsE",
  authDomain: "lab7-6bf28.firebaseapp.com",
  projectId: "lab7-6bf28",
  storageBucket: "lab7-6bf28.firebasestorage.app",
  messagingSenderId: "1081996125993",
  appId: "1:1081996125993:web:6a673851dfe789bdc6b938"
};

// Initialize Firebase
initializeApp(firebaseConfig);
