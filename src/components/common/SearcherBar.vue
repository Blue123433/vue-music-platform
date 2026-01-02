<template>
  <div class="search-bar">
    <input 
      v-model="searchKeyword" 
      @keyup.enter="handleSearch"
      placeholder="搜索歌曲/歌手..."
      class="search-input"
    ><!-- 回车事件：按下回车键触发搜索，提升交互便捷性 -->
    <button @click="handleSearch" class="search-btn">搜索</button>
  </div>
</template>

<script>
export default {
  name: 'SearchBar',
  data() {
    return {
      searchKeyword: ''
    };
  },
  methods: {
    handleSearch() {
      if (!this.searchKeyword.trim()) return;
      // 向父组件传递搜索关键词
      this.$emit('search', this.searchKeyword);
      // 清空
      this.searchKeyword = '';
    }
  }
};
</script>

<style scoped>
.search-bar {
  display: flex;
  gap: 0;
  width: 300px;
  align-items: center;
  height: 32px;
}
.search-input {
  flex: 1;
  max-width: 240px;
  padding: 0 12px;
  border-radius: 20px 0 0 20px;
  border: 1px solid #ddd;
  outline: none;
  height: 100%;
  line-height: 32px;
  box-sizing: border-box;
}
.search-btn {
  padding: 0 16px;
  background: #f03861;
  color: #fff;
  border: none;
  border-radius: 0 20px 20px 0;
  cursor: pointer;
  transition: background 0.3s; /* 背景色过渡，实现悬浮渐变效果 */
  height: 100%;
  line-height: 32px;
  min-width: 60px;
  text-align: center;
  white-space: nowrap;
}
.search-btn:hover {
  background: #e02851;
}
</style>