import Vue from 'vue'
import Router from 'vue-router'
import Home from '@/views/Home'
import Login from '@/views/Login'
import SongDetail from '@/views/SongDetail'
import MvDetail from '@/views/MvDetail'
import MyPlaylists from '@/views/MyPlaylists'
import Profile from '@/views/Profile'
import PlaylistDetail from '@/views/PlaylistDetail'

Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    //重定向路由：访问根路径 / 时，自动跳转到 /home
    { 
      path: '/', 
      redirect: '/home' 
    },
    //首页
    {
      path: '/home',
      name: 'Home',
      component: Home
    },
    //登录页
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    //歌曲详情页
    {
      path: '/song/:id',
      name: 'SongDetail',
      component: SongDetail
    },
    //mv详情
    {
      path: '/mv/:id',
      name: 'MvDetail',
      component: MvDetail
    },
    //我的歌单
    {
      path: '/my-playlists',
      name: 'MyPlaylists',
      component: MyPlaylists
    },
    //个人中心
    {
      path: '/profile',
      name: 'Profile',
      component: Profile
    },
    //歌单详情
    {
      path: '/playlist-detail/:id',
      name: 'PlaylistDetail',
      component: PlaylistDetail
    }
  ]
})