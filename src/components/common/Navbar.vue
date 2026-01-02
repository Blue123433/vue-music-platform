<template>
  <div class="navbar">
    <div class="navbar-container">
      <!-- 左侧：Logo -->
      <div class="navbar-left">
        <div class="logo">
          <router-link to="/home">音乐平台</router-link>
        </div>
      </div>

      <!-- 中间：导航菜单 -->
      <div class="navbar-middle">
        <ul class="nav-menu">
          <li>
            <router-link 
              to="/home" 
              class="menu-item" 
              :class="{active: $route.path === '/home'}"
            >
              首页
            </router-link>
          </li>
          <li v-if="isLogin">
            <router-link 
              to="/my-playlists" 
              class="menu-item" 
              :class="{active: $route.path === '/my-playlists'}"
            >
              我的歌单
            </router-link>
          </li>
        </ul>
      </div>

      <!-- 右侧：搜索框 + 登录按钮 -->
      <div class="navbar-right">
        <SearchBar @search="handleSearch" />
        <div class="user-btn">
          <router-link to="/login" v-if="!isLogin" class="login">登录</router-link>
          <router-link to="/profile" v-else class="profile">个人中心</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SearchBar from './SearcherBar.vue'
export default {
  name: 'Navbar',
  data() {
    return {
      isLogin: localStorage.getItem('isLogin') === 'true'
    }
  },
  methods: {
    handleStorageChange() {
      this.isLogin = localStorage.getItem('isLogin') === 'true'
    },
    handleSearch(keyword) {
      this.$emit('searchMusic', keyword)
    }
  },
  mounted() {
    window.addEventListener('storage', this.handleStorageChange)
  },
  beforeDestroy() {
    window.removeEventListener('storage', this.handleStorageChange)
  },
  components: { SearchBar }
}
</script>

<style scoped>
/* 导航栏全局样式 */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  z-index: 999;
  width: 100%;
}

.navbar-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.navbar-left {
  flex: 0 0 auto;
}

.navbar-middle {
  flex: 0 0 auto;
}

.navbar-right {
  flex: 0 1 auto;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: nowrap; /* 防止子元素换行/挤压 */
}

.logo a {
  font-size: 20px;
  font-weight: bold;
  color: #f03861;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}

.menu-item {
  margin: 0 15px;
  color: #333;
  font-size: 14px;
  text-decoration: none;
}

.menu-item.active {
  color: #f03861;
  font-weight: bold;
}

.user-btn a {
  padding: 5px 15px;
  background: #f03861;
  color: #fff;
  border-radius: 20px;
  font-size: 14px;
  text-decoration: none;
  height: 32px;
  line-height: 32px;
  display: inline-block;
}

.navbar-right .search-bar {
  margin: 0;
  width: 300px !important;
  display: inline-flex;
  align-items: center;
}
</style>