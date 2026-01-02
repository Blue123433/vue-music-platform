<template>
  <div class="mv-detail">
    <div class="detail-container">
      <!-- MV播放容器：相对定位承载封面、按钮、视频，通过层级控制显示优先级 -->
      <div class="mv-player">
        <!-- 封面：未播放时显示 -->
        <img :src="mv.cover" alt="MV封面" class="mv-cover" v-if="!isPlaying">
        <!-- 播放按钮：未播放时显示，层级最高可点击 -->
        <div class="play-btn" @click="playMv" v-if="!isPlaying">点击播放MV</div>
        <!-- 视频标签：始终存在，播放时覆盖封面 -->
        <video 
          ref="videoRef" 
          :src="mv.videoUrl" 
          class="mv-video"
          controls
        ></video>
      </div>

      <!-- MV信息 -->
      <div class="mv-info">
        <h2 class="mv-name">{{ mv.name }}</h2>
        <p class="mv-singer">歌手：{{ mv.singer }}</p>
        <p class="mv-desc">{{ mv.desc }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { mvDetailMock } from '@/mock/mockData';

export default {
  name: 'MvDetail',
  data() {
    return {
      mv: {
        id: this.$route.params.id,
        name: '',
        singer: '',
        cover: '',
        desc: '',
        videoUrl: ''
      },
      isPlaying: false // 播放状态标记，控制封面/按钮显示
    }
  },
  mounted() {
    this.getMvDetail();
    // nextTick确保视频标签渲染完成后再绑定事件
    this.$nextTick(() => {
      this.bindVideoEvents();
    });
  },
  beforeDestroy() {
    // 移除事件监听，防止内存泄漏
    const videoElement = this.$refs.videoRef;
    if (videoElement) {
      videoElement.onended = null;
      videoElement.onpause = null;
      videoElement.onplay = null;
    }
  },
  methods: {
    // 获取MV详情
    getMvDetail() {
      const routeMvId = this.$route.params.id;
      const mvId = Number(routeMvId);
      const targetMv = mvDetailMock(mvId);
      
      if (targetMv) {
        this.mv = targetMv;
      } else {
        this.mv = {
          id: 1,
          name: '晴天MV（默认）',
          singer: '周杰伦',
          cover: 'https://picsum.photos/800/450?mv1',
          desc: '《晴天》MV讲述了一段青涩的校园爱情故事，画面清新治愈，是周杰伦经典MV之一。',
          videoUrl: require('../assets/video/action_20250923004440838_sys.mp4')
        }
      }
    },

    // 绑定视频事件
    bindVideoEvents() {
      const videoElement = this.$refs.videoRef;
      if (!videoElement) return;

      // 视频播放时同步状态
      videoElement.onplay = () => {
        this.isPlaying = true;
      };

      // 视频播放结束
      videoElement.onended = () => {
        this.isPlaying = false;
        videoElement.currentTime = 0;
      };

      // 视频手动暂停
      videoElement.onpause = () => {
        if (videoElement.currentTime < videoElement.duration && videoElement.duration > 0) {
          this.isPlaying = false;
        }
      };
    },

    playMv() {
      const videoElement = this.$refs.videoRef;
      if (!videoElement) return;

      // 捕获播放异常，给出提示
      videoElement.play().catch(err => {
        console.error('视频播放失败：', err);
        alert('自动播放失败，请手动点击视频控件播放～');
      });
    }
  }
}
</script>

<style scoped>
.mv-detail {
  background: #f5f5f5;
  padding: 30px 0;
  min-height: calc(100vh - 60px);
}
.detail-container {
  width: 1200px;
  margin: 0 auto;
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.mv-player {
  position: relative;
  width: 100%;
  height: 450px;
  margin-bottom: 30px;
  border-radius: 8px;
  overflow: hidden;
  background: #000;
}

.mv-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  object-fit: cover; /* 防止视频拉伸，保持画面完整 */
}

.mv-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 2;
  position: relative;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(0,0,0,0.5);
  color: #fff;
  text-align: center;
  line-height: 80px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s ease;
  z-index: 3;
}
.play-btn:hover {
  background: rgba(240, 56, 97, 0.7);
}

.mv-name {
  font-size: 24px;
  margin-bottom: 10px;
  color: #333;
}
.mv-singer {
  font-size: 16px;
  margin-bottom: 10px;
  color: #666;
}
.mv-desc {
  font-size: 14px;
  line-height: 1.8;
  color: #999;
}
</style>