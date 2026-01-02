<template>
  <div class="playlist-detail">
    <div class="detail-container">
      <!-- 返回按钮 + 歌单名称 -->
      <div class="detail-header">
        <button class="back-btn" @click="goBack">← 返回我的歌单</button>
        <h2 class="playlist-title">{{ currentPlaylist.name }}</h2>
      </div>

      <!-- 歌单内歌曲列表 -->
      <div class="song-list" v-if="currentPlaylist.songs.length > 0">
        <div class="song-item" v-for="song in currentPlaylist.songs" :key="song.id">
          <div class="song-info">
            <img :src="song.cover" alt="歌曲封面" class="song-cover">
            <div class="song-text">
              <p class="song-name">{{ song.name }}</p>
              <p class="song-singer">{{ song.singer }}</p>
            </div>
          </div>
          <button class="remove-btn" @click="removeSong(song.id)">移除</button>
        </div>
      </div>

      <!-- 空歌单提示 -->
      <div class="empty-tip" v-else>
        <p>该歌单暂无歌曲，快去歌曲详情页添加吧～</p>
        <button class="go-add-btn" @click="goToHome">去添加歌曲</button>
      </div>
    </div>
  </div>
</template>

<script>
import { playlistDetailMock } from '@/mock/mockData';

export default {
  name: 'PlaylistDetail',
  data() {
    return {
      currentPlaylist: {
        id: '',
        name: '',
        songs: []
      },
      allPlaylists: [] // 所有歌单数据
    }
  },
  mounted() {
    // 加载所有歌单数据
    this.loadPlaylists()
    // 获取当前歌单ID
    const playlistId = Number(this.$route.params.id)
    // 优先从本地歌单中匹配当前歌单
    const localPlaylist = this.allPlaylists.find(list => list.id === playlistId)
    if (localPlaylist) {
      // 本地有该歌单：直接使用本地数据
      this.currentPlaylist = localPlaylist
    } else {
      const mockPlaylist = playlistDetailMock(playlistId)
      this.currentPlaylist = mockPlaylist
      this.allPlaylists.push(mockPlaylist)
      localStorage.setItem('userPlaylists', JSON.stringify(this.allPlaylists))
    }
  },
  methods: {
    // 加载歌单数据
    loadPlaylists() {
      const savedPlaylists = localStorage.getItem('userPlaylists')
      if (savedPlaylists) {
        // 本地有缓存：直接加载本地数据
        this.allPlaylists = JSON.parse(savedPlaylists)
      } else {
        import('@/mock/mockData').then(res => {
          const mockPlaylists = res.userPlaylistsMock()
          this.allPlaylists = mockPlaylists
          // 同步到本地存储
          localStorage.setItem('userPlaylists', JSON.stringify(mockPlaylists))
        })
      }
    },
    // 从歌单移除歌曲
    removeSong(songId) {
      if (confirm('确定要从歌单中移除该歌曲吗？')) {
        // 过滤掉要删除的歌曲
        this.currentPlaylist.songs = this.currentPlaylist.songs.filter(song => song.id !== songId)
        // 更新本地存储的歌单数据
        this.allPlaylists = this.allPlaylists.map(list => {
          if (list.id === this.currentPlaylist.id) {
            return this.currentPlaylist
          }
          return list
        })
        localStorage.setItem('userPlaylists', JSON.stringify(this.allPlaylists))
        alert('歌曲已从歌单中移除！')
      }
    },
    // 返回我的歌单页面
    goBack() {
      this.$router.push('/my-playlists')
    },
    // 跳转到首页添加歌曲
    goToHome() {
      this.$router.push('/home')
    }
  }
}
</script>

<style scoped>
.playlist-detail {
  background: #f5f5f5;
  padding: 30px 0;
  min-height: calc(100vh - 60px);
  padding-top: 80px;
}
.detail-container {
  width: 1200px;
  margin: 0 auto;
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}
.back-btn {
  padding: 8px 15px;
  border: 1px solid #ddd;
  background: #fff;
  color: #333;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #f5f5f5;
}
.playlist-title {
  font-size: 20px;
  color: #333;
  margin: 0;
}
.song-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.song-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
}
.song-info {
  display: flex;
  align-items: center;
  gap: 15px;
}
.song-cover {
  width: 60px;
  height: 60px;
  border-radius: 4px;
  object-fit: cover;
}
.song-text {
  display: flex;
  flex-direction: column;
}
.song-name {
  font-size: 16px;
  color: #333;
  margin: 0 0 5px 0;
}
.song-singer {
  font-size: 12px;
  color: #999;
  margin: 0;
}
.remove-btn {
  padding: 5px 10px;
  border: 1px solid #ff4444;
  background: #fff;
  color: #ff4444;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}
.remove-btn:hover {
  background: #ff4444;
  color: #fff;
}
.empty-tip {
  text-align: center;
  padding: 50px 0;
  color: #999;
  font-size: 14px;
}
.go-add-btn {
  margin-top: 20px;
  padding: 8px 20px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.go-add-btn:hover {
  background: #e02851;
}
</style>