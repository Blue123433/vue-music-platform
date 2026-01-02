<template>
  <div class="carousel">
    <div class="carousel-wrap" @mouseenter="pauseAutoPlay" @mouseleave="resumeAutoPlay">
      <!-- 轮播内容容器 -->
      <div class="carousel-content" ref="carouselContent">
        <!-- 遍历无限循环后的列表，始终显示当前项+左右相邻项 -->
        <div
          class="carousel-item"
          v-for="(item, idx) in infiniteCarouselList"
          :key="`${item.uniqueKey || idx}-${idx}`"
          :style="getItemStyle(idx)"
        >
          <div class="carousel-img-wrapper">
            <img :src="item.imgUrl" :alt="item.alt || `轮播图${idx + 1}`" loading="lazy" />
          </div>
        </div>
      </div>
      <!-- 箭头 -->
      <div class="arrow left-arrow" @click="prev">←</div>
      <div class="arrow right-arrow" @click="next">→</div>
    </div>
    <!-- 小圆点 -->
    <div class="carousel-dots">
      <span
        class="dot"
        v-for="(item, idx) in carouselList"
        :key="item.uniqueKey || idx"
        :class="{ active: idx === realCurrentIndex }"
        @click="goTo(idx)"
      ></span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Carousel',
  props: {
    carouselList: {
      type: Array,
      required: true,
      default: () => []
    }
  },
  data() {
    return {
      baseIndex: 100, // 基础索引
      autoPlayTimer: null // 自动轮播定时器
    };
  },
  computed: {
    // 无限循环列表
    infiniteCarouselList() {
      const rawList = [...this.carouselList];
      if (rawList.length <= 1) {
        return rawList;
      }
      // 重复3次列表
      const repeatList = [...rawList, ...rawList, ...rawList];
      // 给每个项添加唯一标识，避免v-for key重复
      return repeatList.map((item, idx) => ({
        ...item,
        uniqueKey: item.uniqueKey || idx
      }));
    },
    // 当前激活索引（基于基础索引，始终指向中间重复层的项）
    currentIndex() {
      return this.baseIndex;
    },
    // 真实索引（映射到原始carouselList，用于小圆点激活）
    realCurrentIndex() {
      const rawLen = this.carouselList.length;
      if (rawLen <= 1) {
        return 0;
      }
      // 取模运算，映射为原始列表索引
      return this.currentIndex % rawLen;
    },
    // 原始列表长度
    rawListLen() {
      return this.carouselList.length;
    }
  },
  methods: {
    //计算每个轮播项样式，实现大图+左右小图布局
    getItemStyle(idx) {
      const rawLen = this.rawListLen;
      if (rawLen <= 1) {
        // 只有1张图时，仅显示大图
        return {
          width: '80%',
          height: '400px',
          zIndex: 10,
          opacity: 1,
          transform: 'translate(-50%, -50%)',
          position: 'absolute',
          top: '50%',
          left: '50%',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        };
      }

      // 计算当前项与激活项的相对索引差
      const diff = idx - this.currentIndex;
      const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transition: 'all 0.5s ease', // 平滑过渡
        borderRadius: '8px', 
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        boxSizing: 'border-box'
      };

      // 仅显示当前项和左右相邻项，其他项隐藏
      switch (diff) {
        case 0:
          // 中间大图
          style.width = '80%';
          style.height = '400px';
          style.zIndex = 10;
          style.opacity = 1;
          style.transform = 'translate(-50%, -50%)';
          break;
        case -1:
          // 左侧小图→ 向右播放时，左侧小图向左偏移
          style.width = '60%';
          style.height = '300px';
          style.zIndex = 5;
          style.opacity = 0.8;
          style.transform = 'translate(-80%, -50%)';
          break;
        case 1:
          // 右侧小图→ 向右播放时，右侧小图向右偏移
          style.width = '60%';
          style.height = '300px';
          style.zIndex = 5;
          style.opacity = 0.8;
          style.transform = 'translate(-20%, -50%)';
          break;
        default:
          // 非相邻项：完全隐藏
          style.width = '0';
          style.height = '0';
          style.zIndex = 1;
          style.opacity = 0;
          style.transform = 'translate(-50%, -50%)';
          break;
      }

      return style;
    },
    // 向右切换
    next() {
      const rawLen = this.rawListLen;
      if (rawLen <= 1) {
        return;
      }

      // 基础索引自增
      this.baseIndex++;

      // 当索引偏移过大时，重置基础索引
      if (this.baseIndex >= this.infiniteCarouselList.length - rawLen) {
        // 重置到中间重复层
        this.baseIndex = rawLen + (this.baseIndex % rawLen);
        // 强制刷新DOM，无过渡痕迹
        this.$nextTick(() => {
          if (this.$refs.carouselContent) {
            this.$refs.carouselContent.style.transition = 'none';
            this.$refs.carouselContent.offsetHeight; // 触发重绘
            this.$refs.carouselContent.style.transition = '';
          }
        });
      }
    },
    // 向左切换
    prev() {
      const rawLen = this.rawListLen;
      if (rawLen <= 1) {
        return;
      }

      this.baseIndex--;

      // 索引过小时重置
      if (this.baseIndex < rawLen) {
        this.baseIndex = rawLen + (this.baseIndex % rawLen);
        this.$nextTick(() => {
          if (this.$refs.carouselContent) {
            this.$refs.carouselContent.style.transition = 'none';
            this.$refs.carouselContent.offsetHeight; // 触发重绘
            this.$refs.carouselContent.style.transition = '';
          }
        });
      }
    },
    // 小圆点跳转
    goTo(idx) {
      const rawLen = this.rawListLen;
      if (rawLen <= 1 || idx < 0 || idx >= rawLen) {
        return;
      }
      // 跳转时保持基础索引在中间重复层，确保两侧有小图
      this.baseIndex = rawLen + idx;
    },
    // 暂停自动轮播
    pauseAutoPlay() {
      if (this.autoPlayTimer) {
        clearInterval(this.autoPlayTimer);
      }
    },
    // 恢复自动轮播
    resumeAutoPlay() {
      this.autoPlayTimer = setInterval(() => {
        this.next();
      }, 3000);
    }
  },
  mounted() {
    // 初始化自动轮播
    if (this.carouselList.length > 1) { // 只有当列表长度大于1时才启动自动轮播
      this.autoPlayTimer = setInterval(() => {
        this.next();
      }, 3000);
    }
  },
  watch: {
    carouselList(newVal) {
      if (newVal.length > 0) {
        this.baseIndex = 100; // 重置基础索引
        this.pauseAutoPlay(); // 先暂停定时器
        // 若列表长度大于1，重新启动自动轮播
        if (newVal.length > 1) {
          this.resumeAutoPlay();
        }
      }
    }
  },
  beforeDestroy() {
    clearInterval(this.autoPlayTimer);
    this.autoPlayTimer = null;
  }
};
</script>

<style scoped>
.carousel {
  width: 1200px;
  margin: 20px auto;
}

.carousel-wrap {
  position: relative;
  width: 100%;
  height: 450px;
  overflow: visible;
  display: flex;
  align-items: center;
  justify-content: center; /* 居中显示轮播内容 */
  box-sizing: border-box;
}

.carousel-content {
  position: relative;
  width: 80%;
  height: 400px;
}

.carousel-item {
  transition: all 0.5s ease;
  box-sizing: border-box;
}

.carousel-img-wrapper {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.carousel-item img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保持图片比例不变形 */
  transition: transform 0.3s ease;
}

.carousel-item img:hover {
  transform: scale(1.02)
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 80px;
  background: rgba(0, 0, 0, 0.3);
  color: #fff;
  font-size: 20px;
  text-align: center;
  line-height: 80px;
  cursor: pointer;
  z-index: 20;
  border: none;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  transition: background-color 0.3s ease;
  opacity: 1;
}

.arrow:hover {
  background: rgba(0, 0, 0, 0.5);
}

.left-arrow {
  left: 50px;
}

.right-arrow {
  right: 50px;
}

/* 小圆点样式 */
.carousel-dots {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  gap: 10px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot.active {
  background: #f03861;
  transform: scale(1.2);
}

/* 鼠标悬浮暂停自动轮播 */
.carousel-wrap:hover {
  cursor: default;
}
</style>