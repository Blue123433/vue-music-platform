<template>
  <div class="home">
    <div class="home-container">

      <!-- 一级分类 -->
      <div class="first-level-nav">
        <button class="first-level-btn" 
          :class="{active: currentFirstType === 'music'}"
          @click="switchFirstType('music')">音乐</button>

        <button class="first-level-btn" 
          :class="{active: currentFirstType === 'mv'}"
          @click="switchFirstType('mv')">MV</button>
      </div>

      <!-- 轮播图 -->
      <Carousel :carouselList="currentCarouselList" />

      <!-- 二级分类 -->
      <div class="second-level-nav">
        <button class="second-level-btn" 
          v-for="category in currentSecondCategories" 
          :key="category.id"
          :class="{active: currentSecondCategory === category.name}"
          @click="changeSecondCategory(category.name)">{{category.name}}</button>
      </div>

      <!-- 内容列表 -->
      <div class="content-list">
        <!-- 音乐列表 -->
        <div class="music-grid" v-if="currentFirstType === 'music'">
          <!-- 循环渲染歌曲卡片：优先显示搜索结果，无搜索结果显示筛选后的音乐列表 -->
          <div class="song-card" 
            v-for="song in (searchResult.length ? searchResult : filteredMusicList)" 
            :key="song.id" 
            @click="goToSongDetail(song.id)">
            <div class="card-img">
              <img :src="song.cover" alt="歌曲封面" class="song-cover">
            </div>
            <div class="card-info">
              <p class="song-name" :title="song.name">{{ song.name }}</p>
              <p class="song-singer" :title="song.singer">{{ song.singer }}</p>
            </div>
          </div>
        </div>

        <!-- MV列表 -->
        <div class="mv-grid" v-else>
          <div class="mv-card" 
            v-for="mv in (searchResult.length ? searchResult : filteredMvList)" 
            :key="mv.id" 
            @click="goToMvDetail(mv.id)">
            <div class="card-img">
              <img :src="mv.cover" alt="MV封面" class="mv-cover">
            </div>
            <div class="card-info">
              <p class="mv-name" :title="mv.name">{{ mv.name }}</p>
              <p class="mv-singer" :title="mv.singer">{{ mv.singer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Carousel from '@/components/common/Carousel'
import SearchBar from '@/components/common/SearcherBar'
import { musicListMock, mvListMock, bannerMock } from '../mock/mockData.js'

export default {
  name: 'Home',
  components: {
    Carousel,
    SearchBar
  },
  data() {
    return {
      currentFirstType: 'music',
      currentSecondCategory: '',
      secondCategories: {
        music: [],
        mv: []
      },
      carouselData: {
        music: [],
        mv: []
      },
      musicList: [],
      mvList: [],
      searchKeyword: '',
      searchResult: []
    }
  },
  computed: {
    currentSecondCategories() {
      return this.secondCategories[this.currentFirstType]
    },
    currentCarouselList() {
      return this.carouselData[this.currentFirstType]
    },
    filteredMusicList() {
      return this.musicList
    },
    filteredMvList() {
      return this.mvList
    }
  },
  mounted() {
    // 初始化二级分类
    this.initSecondCategories()
    // 初始化页面数据
    this.initData()
  },
  methods: {
    // 初始化二级分类
    initSecondCategories() {
      // 提取音乐分类（Object.keys 获取 musicListMock 的所有键）
      const musicCategoryNames = Object.keys(musicListMock)
      this.secondCategories.music = musicCategoryNames.map((name, index) => ({
        id: index + 1,
        name: name
      }))

      const mvCategoryNames = Object.keys(mvListMock)
      this.secondCategories.mv = mvCategoryNames.map((name, index) => ({
        id: index + 1,
        name: name
      }))

      // 初始化
      this.currentSecondCategory = (this.secondCategories.music[0] && this.secondCategories.music[0].name) || '热门音乐'
    },
    // 初始化页面数据
    initData() {
      this.loadBanner(this.currentFirstType)
      if (this.currentFirstType === 'music') {
        this.loadMusicList(this.currentSecondCategory)
      } else {
        this.loadMvList(this.currentSecondCategory)
      }
    },
    // 切换一级分类
    switchFirstType(type) {
      this.currentFirstType = type
      // 切换后重置二级分类为当前类型的第一个
      this.currentSecondCategory = (this.secondCategories[type] && this.secondCategories[type][0] && this.secondCategories[type][0].name) || ''
      this.loadBanner(type)
      if (type === 'music') {
        this.loadMusicList(this.currentSecondCategory)
      } else {
        this.loadMvList(this.currentSecondCategory)
      }
      // 清空
      this.searchResult = []
    },
    // 切换二级分类
    changeSecondCategory(categoryName) {
      this.currentSecondCategory = categoryName
      if (this.currentFirstType === 'music') {
        this.loadMusicList(categoryName)
      } else {
        this.loadMvList(categoryName)
      }
      // 清空
      this.searchResult = []
    },
    // 加载轮播图数据
    loadBanner(type) {
      try {
        const bannerList = bannerMock(type)
        this.carouselData[type] = bannerList
      } catch (err) {
        console.error('加载轮播图失败：', err)
        this.carouselData[type] = [
          { imgUrl: `https://picsum.photos/1200/400?${type}1` },
          { imgUrl: `https://picsum.photos/1200/400?${type}2` },
          { imgUrl: `https://picsum.photos/1200/400?${type}3` }
        ]
      }
    },
    // 加载音乐列表数据
    loadMusicList(category) {
      try {
        const musicData = musicListMock[category] || musicListMock['热门音乐']
        this.musicList = musicData.data
      } catch (err) {
        console.error('加载音乐列表失败：', err)
        this.musicList = musicListMock['热门音乐'].data
      }
    },
    // 加载 MV 列表数据
    loadMvList(category) {
      try {
        const mvData = mvListMock[category] || mvListMock['热门MV']
        this.mvList = mvData.data
      } catch (err) {
        console.error('加载MV列表失败：', err)
        this.mvList = mvListMock['热门MV'].data
      }
    },
    // 跳转歌曲详情
    goToSongDetail(songId) {
      this.$router.push(`/song/${songId}`)
    },
    // 跳转MV详情
    goToMvDetail(mvId) {
      this.$router.push(`/mv/${mvId}`)
    },

    // 处理搜索
    onSearch(keyword) {
      // 清空搜索结果
      this.searchResult.splice(0, this.searchResult.length); 
      if (!keyword.trim()) {
        this.searchKeyword = ''
        return
      }
      this.searchKeyword = keyword.trim()
      //不区分大小写搜索
      const lowerKeyword = this.searchKeyword.toLowerCase()
      let result = []
      if (this.currentFirstType === 'music') {
        result = this.musicList.filter(song => 
          song.name.toLowerCase().includes(lowerKeyword) || song.singer.toLowerCase().includes(lowerKeyword)
        )
      } else {
        result = this.mvList.filter(mv => 
          mv.name.toLowerCase().includes(lowerKeyword) || mv.singer.toLowerCase().includes(lowerKeyword)
        )
      }
      this.searchResult.push(...result); 
    }
  }
}
</script>

<style scoped>
.search-title {
  color: #333;
  font-size: 16px;
  margin: 10px 0;
}
.search-bar {
  margin: 10px 0;
}
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  z-index: 999;
}
.navbar-container {
  width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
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
.navbar-right {
  display: flex;
  align-items: center;
  gap: 15px;
}
.user-btn a {
  padding: 5px 15px;
  background: #f03861;
  color: #fff !important;
  border-radius: 20px;
  font-size: 14px;
  text-decoration: none;
}
.home {
  background: #f5f5f5;
  padding-top: 20px;
  min-height: 100vh;
}
.home-container {
  width: 1200px;
  margin: 0 auto;
}
.first-level-nav {
  margin: 5px 0;
  display: flex;
  gap: 10px;
}
.first-level-btn {
  padding: 8px 20px;
  border: none;
  background: #fff;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
}
.first-level-btn.active {
  background: #f03861;
  color: #fff;
}
.carousel {
  margin: 20px 0;
  border-radius: 8px;
  overflow: hidden;
}
.second-level-nav {
  margin: 20px 0;
  display: flex;
  gap: 15px;
  overflow-x: auto;/* 横向滚动 */
  padding-bottom: 10px;
}
.second-level-btn {
  padding: 8px 20px;
  border: none;
  background: #f5f5f5;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  white-space: nowrap;/* 文字不换行 */
}
.second-level-btn.active {
  background: #f03861;
  color: #fff;
}
/* 隐藏滚动条 */
.second-level-nav::-webkit-scrollbar {
  display: none;
}
.second-level-nav {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.content-list {
  margin-top: 10px;
}
.music-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);/* 6列等分 */
  gap: 20px;
}
.song-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}
.song-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}
.card-img {
  width: 100%;
  aspect-ratio: 1/1; /* 正方形比例 */
  overflow: hidden;
}
.song-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;/* 保持图片比例，裁剪多余部分 */
}
.card-info {
  padding: 10px;
}
.song-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.song-singer {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mv-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.mv-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}
.mv-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}
.mv-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mv-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;/* 隐藏溢出内容，省略号显示 */
}
.mv-singer {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 响应式布局：适配不同屏幕尺寸 */
@media (max-width: 1200px) {
  .home-container {
    width: 95%;
  }
  .music-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .mv-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 768px) {
  .music-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .mv-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>