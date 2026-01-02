<template>
  <div class="my-playlists">
    <div class="playlist-container">
      <div class="playlist-header">
        <h2 class="page-title">我的歌单</h2>
        <div class="new-playlist">
          <input v-model="newPlaylistName" placeholder="输入歌单名称" class="new-name-input">
          <button class="create-btn" @click="createPlaylist">新建歌单</button>
        </div>
      </div>

      <!-- 歌单列表 -->
      <div class="playlist-list" v-if="playlists.length > 0">
        <div class="playlist-item" v-for="list in playlists" :key="list.id">
          <!-- 点击歌单名称进入详情页 -->
          <div class="playlist-info" @click="goToPlaylistDetail(list.id)">
            <span class="playlist-name">{{ list.name }}</span>
            <span class="song-count">{{ list.songs.length }}首歌曲</span>
          </div>
          <!-- 删除歌单按钮 -->
          <button class="delete-btn" @click.stop="deletePlaylist(list.id)">删除</button>
        </div>
      </div>

      <!-- 空歌单提示 -->
      <div class="empty-tip" v-else>
        <p>暂无歌单，点击上方输入框创建你的第一个歌单吧～</p>
      </div>
    </div>
  </div>
</template>

<script>
import { userPlaylistsMock } from '@/mock/mockData';

export default {
  name: 'MyPlaylists',
  data() {
    return {
      newPlaylistName: '', // 新建歌单名称
      playlists: [] // 歌单列表
    }
  },
  mounted() {
    // 加载歌单数据
    this.loadPlaylists()
  },
  methods: {
    // 加载歌单数据
    loadPlaylists() {
      const savedPlaylists = localStorage.getItem('userPlaylists')
      if (savedPlaylists) {
        // 本地有缓存：直接加载本地数据
        this.playlists = JSON.parse(savedPlaylists)
      } else {
        const mockPlaylists = userPlaylistsMock()
        this.playlists = mockPlaylists
        localStorage.setItem('userPlaylists', JSON.stringify(mockPlaylists))
      }
    },
    // 新建歌单
    createPlaylist() {
      if (!this.newPlaylistName.trim()) {
        alert('歌单名称不能为空！')
        return
      }
      // 检查歌单名称是否重复
      const isDuplicate = this.playlists.some(list => list.name === this.newPlaylistName.trim())
      if (isDuplicate) {
        alert('该歌单名称已存在！')
        return
      }
      // 创建新歌单
      const newPlaylist = {
        id: Date.now(), // 用时间戳作为唯一ID
        name: this.newPlaylistName.trim(),
        songs: [] // 初始无歌曲
      }
      this.playlists.push(newPlaylist)
      // 保存到本地存储
      localStorage.setItem('userPlaylists', JSON.stringify(this.playlists))
      // 清空输入框
      this.newPlaylistName = ''
      alert(`歌单「${newPlaylist.name}」创建成功！`)
    },
    // 删除歌单
    deletePlaylist(playlistId) {
      if (confirm('确定要删除该歌单吗？删除后歌单内的歌曲也会被移除！')) {
        this.playlists = this.playlists.filter(list => list.id !== playlistId)
        // 更新本地存储
        localStorage.setItem('userPlaylists', JSON.stringify(this.playlists))
        alert('歌单删除成功！')
      }
    },
    // 进入歌单详情页
    goToPlaylistDetail(playlistId) {
      this.$router.push(`/playlist-detail/${playlistId}`)
    }
  }
}
</script>

<style scoped>
.my-playlists {
  background: #f5f5f5;
  padding: 30px 0;
  min-height: calc(100vh - 60px);
  padding-top: 80px;
}
.playlist-container {
  width: 1200px;
  margin: 0 auto;
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.playlist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}
.page-title {
  font-size: 20px;
  color: #333;
  margin: 0;
}
.new-playlist {
  display: flex;
  gap: 10px;
}
.new-name-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
  outline: none;
}
.create-btn {
  padding: 8px 20px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.create-btn:hover {
  background: #e02851;
}
.playlist-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.playlist-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
  transition: background 0.3s;
}
.playlist-item:hover {
  background: #f5f5f5;
}
.playlist-info {
  display: flex;
  flex-direction: column;
  cursor: pointer;
}
.playlist-name {
  font-size: 16px;
  color: #333;
  margin-bottom: 5px;
}
.song-count {
  font-size: 12px;
  color: #999;
}
.delete-btn {
  padding: 5px 10px;
  border: 1px solid #ff4444;
  background: #fff;
  color: #ff4444;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}
.delete-btn:hover {
  background: #ff4444;
  color: #fff;
}
.empty-tip {
  text-align: center;
  padding: 50px 0;
  color: #999;
  font-size: 14px;
}
</style>