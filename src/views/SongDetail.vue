<template>
  <div class="song-detail">
    <div class="detail-container">
      <audio ref="audioRef" :src="song.audioUrl" style="display: none;"></audio>

      <!-- 歌曲基本信息 -->
      <div class="song-header">
        <img :src="song.cover" alt="歌曲封面" class="song-cover">
        <div class="song-info">
          <h2 class="song-name">{{ song.name }}</h2>
          <p class="song-singer">歌手：{{ song.singer }}</p>
          <p class="song-other">作词：{{ song.lyricist }} / 作曲：{{ song.composer }}</p>
        </div>
      </div>

      <!-- 播放控制 -->
      <div class="play-control">
        <button class="play-btn" @click="togglePlay">
          {{ isPlaying ? '暂停播放' : '开始播放' }}
        </button>
      </div>

      <!-- 歌词展示 -->
      <div class="lyric-box">
        <h3 class="lyric-title">歌词</h3>
        <div class="lyric-content">
          <p v-for="(line, idx) in song.lyric.split('\n')" :key="idx" class="lyric-line">
            {{ line }}
          </p>
        </div>
      </div>

      <!-- 未登录时隐藏“添加到歌单”模块 -->
      <div class="add-playlist" v-if="isLogin">
        <h3 class="add-title">添加到歌单</h3>
        <div class="add-wrap">
          <!-- 无歌单时提示创建 -->
          <div v-if="playlists.length === 0" class="no-playlist-tip">
            <p>暂无歌单，请先<a @click="goToCreatePlaylist">创建歌单</a>！</p>
          </div>
          <!-- 有歌单时显示下拉框 -->
          <div v-else class="add-form">
            <select v-model="selectedPlaylist" class="playlist-select">
              <option v-for="list in playlists" :value="list.id" :key="list.id">
                {{ list.name }}
              </option>
            </select>
            <button class="add-btn" @click="addSongToPlaylist">添加</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { songDetailMock } from '@/mock/mockData';

export default {
  name: 'SongDetail',
  data() {
    return {
      isPlaying: false,
      selectedPlaylist: '',
      song: {
        id: this.$route.params.id,
        name: '',
        singer: '',
        cover: '',
        lyricist: '',
        composer: '',
        lyric: '',
        audioUrl: ''
      },
      playlists: []
    }
  },
  computed: {
    isLogin() {
      return localStorage.getItem('isLogin') === 'true'
    }
  },
  mounted() {
    this.getSongDetail()
    // 加载用户歌单
    this.loadPlaylists()
    // 登录且有歌单时默认选中第一个
    if (this.isLogin && this.playlists.length > 0) {
      this.selectedPlaylist = this.playlists[0].id
    }
  },
  methods: {
    getSongDetail() {
      // 获取路由中的歌曲ID并打印
      const routeSongId = this.$route.params.id;
      console.log('路由中的歌曲ID：', routeSongId, '（类型：', typeof routeSongId, '）');

      // 将路由ID转为数字
      const songId = Number(routeSongId);
      console.log('处理后的歌曲ID：', songId, '（类型：', typeof songId, '）');

      //获取歌曲数据并打印
      const targetSong = songDetailMock(songId);
      console.log('mock返回的歌曲数据：', targetSong); // 关键：查看控制台是否有有效数据

      //赋值给组件的song属性
      if (targetSong) {
        this.song = { ...this.song, ...targetSong }; // 合并赋值，保留原有属性，覆盖新属性
        console.log('组件song赋值后：', this.song); // 查看赋值后的结果
      } else {
        console.error('警告：mock未返回有效歌曲数据！');
        this.song = {
          id: 1,
          name: '晴天（默认）',
          singer: '周杰伦',
          cover: 'https://picsum.photos/200/200?song1',
          lyricist: '周杰伦',
          composer: '周杰伦',
          lyric: '故事的小黄花\n从出生那年就飘着\n童年的荡秋千\n随记忆一直晃到现在',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
        };
      }
    },
    // 加载用户歌单
    loadPlaylists() {
      const savedPlaylists = localStorage.getItem('userPlaylists')
      this.playlists = savedPlaylists ? JSON.parse(savedPlaylists) : []
    },
    // 播放/暂停
    async togglePlay() {
      const audio = this.$refs.audioRef
      if (!audio) {
        console.warn('音频标签未加载完成')
        return
      }

      try {
        if (this.isPlaying) {
          audio.pause()
          this.isPlaying = false
        } else {
          await audio.play()
          this.isPlaying = true
        }
      } catch (error) {
        console.error('音频播放失败：', error.message)
        this.isPlaying = false
        alert('音频播放失败，请手动点击播放按钮重试（部分浏览器限制自动播放）')
      }
    },
    // 添加到歌单
    addSongToPlaylist() {
      if (!this.selectedPlaylist) return
      
      // 检查歌曲是否已在歌单中
      const targetPlaylist = this.playlists.find(list => list.id == this.selectedPlaylist)
      const isDuplicate = targetPlaylist.songs.some(song => song.id == this.song.id)
      if (isDuplicate) {
        alert(`《${this.song.name}》已在歌单「${targetPlaylist.name}」中！`)
        return
      }

      // 添加歌曲到歌单
      targetPlaylist.songs.push({
        id: this.song.id,
        name: this.song.name,
        singer: this.song.singer,
        cover: this.song.cover
      })

      // 更新本地存储
      localStorage.setItem('userPlaylists', JSON.stringify(this.playlists))
      alert(`已将《${this.song.name}》添加到歌单「${targetPlaylist.name}」`)
    },
    // 跳转到创建歌单页面
    goToCreatePlaylist() {
      this.$router.push('/my-playlists')
    }
  }
}
</script>

<style scoped>
/* 原有样式完全不变，无需修改 */
.no-playlist-tip {
  color: #999;
  font-size: 14px;
}
.no-playlist-tip a {
  color: #f03861;
  cursor: pointer;
  text-decoration: underline;
}
.add-form {
  display: flex;
  gap: 10px;
  align-items: center;
}
.song-detail {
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
.song-header {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  align-items: center;
}
.song-cover {
  width: 200px;
  height: 200px;
  border-radius: 8px;
}
.song-name {
  font-size: 24px;
  margin-bottom: 10px;
  color: #333;
}
.song-singer {
  font-size: 16px;
  margin-bottom: 5px;
  color: #666;
}
.song-other {
  font-size: 14px;
  color: #999;
}
.play-control {
  margin-bottom: 30px;
}
.play-btn {
  padding: 10px 30px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
}
.play-btn:hover {
  background: #e02851;
}
.lyric-box {
  margin-bottom: 30px;
}
.lyric-title {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}
.lyric-content {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 4px;
  line-height: 2;
}
.lyric-line {
  font-size: 14px;
  color: #666;
}
.add-playlist {
  margin-top: 20px;
}
.add-title {
  font-size: 18px;
  margin-bottom: 10px;
  color: #333;
}
.playlist-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
  outline: none;
}
.add-btn {
  padding: 8px 20px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.add-btn:hover {
  background: #e02851;
}
</style>