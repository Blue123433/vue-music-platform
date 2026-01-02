import Vue from 'vue'
import App from './App'
import router from './router'
import axios from 'axios'

Vue.prototype.$axios = axios

// 项目启动时默认未登录
localStorage.removeItem('isLogin')

// 路由守卫
router.beforeEach((to,from,next)=>{
  // 获取本地登录状态
  const isLogin= localStorage.getItem('isLogin')=='true'
  
  // 需要登录：我的歌单、个人中心
  const needLoginPages = ['MyPlaylists', 'Profile']
  if (needLoginPages.includes(to.name) && !isLogin) {
    alert('请先登录后再使用歌单/个人中心功能！')
    next('/login')
  } else {
    next()
  }
})

new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>'
})