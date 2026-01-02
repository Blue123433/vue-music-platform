<template>
  <div id="app">
    <!-- Navbar 全局导航栏 -->
    <Navbar @searchMusic="onSearchMusic" />
    <router-view ref="homeRef" />
  </div>
</template>

<script>
// 引入 Navbar 组件
import Navbar from '@/components/common/Navbar'

export default {
  name: 'App',
  components: { Navbar },
  methods: {
    // 接收 Navbar 传递的搜索关键词，转发给 Home.vue
    onSearchMusic(keyword) {
      // 关键：先判断 Home 组件是否存在（避免在登录页/个人中心页报错）
      if (this.$refs.homeRef && typeof this.$refs.homeRef.onSearch === 'function') {
        this.$refs.homeRef.onSearch(keyword) // 调用 Home.vue 的 onSearch 方法
      }else {
       console.log('未找到Home组件或onSearch方法');
      }
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  list-style: none;
  text-decoration: none;
}
#app {
  font-family: "Microsoft Yahei", Arial, sans-serif;
  color: #333;
  padding-top: 60px;
}
</style>