
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Homeview.vue'
import AboutView from '../views/AboutView.vue'
import FirebaseSigninView from '../views/FirebaseSigninView.vue' // 新增导入
import FirebaseRegisterView from '../views/FirebaseRegisterView.vue' // 导入组件
import AdminView from '../views/AdminView.vue'
import AddBookView from '../views/AddBookView.vue'
import WeatherView from '../views/WeatherView.vue'
import CountBookAPI from '../views/CountBookAPI.vue'


const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView
  },
  {
    path: '/FireLogin', // 新增路由
    name: 'FireLogin',
    component: FirebaseSigninView
  },
  {
    path: '/FireRegister', // 新增路由
    name: 'FireRegister',
    component: FirebaseRegisterView
  },
  {
    path: '/admin',
    name: 'Admin',
    component: AdminView
  },
  {
    path: '/addbook',
    name: 'AddBook',
    component: AddBookView
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue')  // 如果你还没有这个文件，需要创建一个
  },
  {
  path: '/WeatherCheck',
  name: 'WeatherCheck',
  component: WeatherView
  },

  {
    path: '/CountBookAPI',
    name: 'CountBookAPI',
    component: CountBookAPI
  }

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router





// import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/Homeview.vue'
// import AboutView from '../views/AboutView.vue'

// const routes = [
//   {
//     path: '/',
//     name: 'Home',
//     component: HomeView
//   },
//   {
//     path: '/about',
//     name: 'About',
//     component: AboutView
//   }
// ]
// const router = createRouter({
//   history: createWebHistory(),
//   routes
// })

// export default router