import { createApp } from 'vue'
import { createWebHistory, createRouter } from 'vue-router'
import App from './App.vue'
import { createPinia } from 'pinia'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import("./pages/home/Home.vue"),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import("./pages/about/About.vue"),
  },
  {
    path: '/advantages',
    name: 'advantages',
    component: () => import("./pages/advantages/Advantages.vue"),
  },
  {
    path: '/numbers',
    name: 'numbers',
    component: () => import("./pages/numbers/Numbers.vue"),
  },
  {
    path: '/reviews',
    name: 'reviews',
    component: () => import("./pages/reviews/Reviews.vue"),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

// router.beforeEach((to, from, next) => {
//   if (to.meta.requiresAuth && !localStorage.token) {
//     next({name: 'login'})
//   } else if(to.name === 'login' && localStorage.token) {
//     next({name: 'profile'})
//   } else next()
// })

const pinia = createPinia()


createApp(App).use(router).use(pinia).mount('#app')
