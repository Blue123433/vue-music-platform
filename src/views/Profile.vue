<template>
  <div class="profile">
    <div class="profile-container">
      <h2 class="page-title">个人中心</h2>

      <!-- 未登录提示 -->
      <div class="not-login" v-if="!isLogin">
        <p>你尚未登录，请先登录后查看个人中心！</p>
        <button class="go-login-btn" @click="goToLogin">立即登录</button>
      </div>

      <!-- 个人信息 -->
      <div v-else>
        <div class="profile-info">
          <!-- 头像 -->
          <div class="avatar">
            <img :src="userInfo.avatar" alt="头像" class="avatar-img">
          </div>
          <!-- 基本信息 -->
          <div class="info-wrap">
            <div class="username">当前用户：{{ username }}</div>
            <button class="logout-btn" @click="logout">退出登录</button>
          </div>
        </div>

        <!-- 信息修改 -->
        <div class="profile-edit">
          <h3 class="edit-title">修改个人信息</h3>
          <div class="form-item">
            <label class="form-label">昵称：</label>
            <input type="text" v-model="nickname" placeholder="请输入新昵称" class="form-input">
          </div>
          <div class="form-item">
            <label class="form-label">个性签名：</label>
            <input type="text" v-model="signature" placeholder="请输入个性签名" class="form-input">
          </div>
          <button class="save-btn" @click="saveInfo">保存修改</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { userMockData } from '../mock/mockData.js';

export default {
  name: 'Profile',
  data() {
    return {
      isLogin: false,
      userInfo: {}, // 当前用户完整信息（头像、账号、昵称、个性签名）
      username: '', // 用户名
      nickname: '', // 昵称
      signature: '' // 个性签名
    }
  },
  mounted() {
    // 初始化 加载本地存储的登录状态和用户信息
    this.loadUserInfo();
    // 监听storage事件：当登录页修改localStorage后，自动触发loadUserInfo更新状态
    window.addEventListener('storage', this.loadUserInfo);
  },
  beforeDestroy() {
    // 组件销毁前（离开个人中心页时）：移除storage监听，防止内存泄漏
    window.removeEventListener('storage', this.loadUserInfo);
  },
  methods: {
    // 加载用户登录状态和信息
    loadUserInfo() {
      const loginStatus = localStorage.getItem('isLogin') === 'true';
      this.isLogin = loginStatus;

      if (!loginStatus) {
        // 未登录时
        this.userInfo = {};
        this.username = '';
        this.nickname = '';
        this.signature = '';
        return;
      }

      // 读取本地存储的用户信息 JSON.parse转成对象
      const localUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      // 合并用户信息：优先本地存储，无则用默认头像兜底
      this.userInfo = {
        avatar: localUser.avatar || 'https://picsum.photos/100/100?avatar',
        ...localUser// 扩展运算符，复制localUser的所有属性
      };

      // 初始化用户名、昵称、个性签名
      this.username = this.userInfo.username || '未知用户';
      // 昵称：优先使用本地存储的修改后昵称，其次是用户原有昵称，最后兜底
      this.nickname = localStorage.getItem('userNickname') || this.userInfo.nickname || this.username;
      // 个性签名：优先使用本地存储的修改后签名，其次兜底为空
      this.signature = localStorage.getItem('userSignature') || '';
    },
    // 跳转到登录页（未登录时点击）
    goToLogin() {
      this.$router.push('/login');
    },
    // 退出登录
    logout() {
      // confirm 弹出确认框，用户点击“确定”才执行退出逻辑
      if (confirm('确定要退出登录吗？')) {
        // 清除本地登录状态和用户信息
        localStorage.removeItem('isLogin');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userNickname');
        localStorage.removeItem('userSignature');
        // 触发 storage 事件，同步全局状态
        window.dispatchEvent(new Event('storage'));
        alert('退出登录成功！');
        // 跳登录页
        this.$router.push('/login');
      }
    },
    // 保存修改
    saveInfo() {
      if (!this.nickname.trim()) {
        alert('昵称不能为空！');
        return;
      }
      // 保存昵称和个性签名到本地存储
      localStorage.setItem('userNickname', this.nickname.trim());
      localStorage.setItem('userSignature', this.signature.trim());
      // 提示修改成功
      alert(`昵称修改为：${this.nickname.trim()}，个性签名修改为：${this.signature || '无'}`);
      // 重新加载用户信息，同步状态
      this.loadUserInfo();
    }
  }
}
</script>

<style scoped>
.profile {
  background: #f5f5f5;
  padding: 30px 0;
  min-height: calc(100vh - 60px);
}
.profile-container {
  width: 1200px;
  margin: 0 auto;
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.page-title {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
}

/* 未登录提示样式 */
.not-login {
  text-align: center;
  padding: 50px 0;
  color: #666;
  font-size: 16px;
}
.go-login-btn {
  margin-top: 20px;
  padding: 8px 20px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.go-login-btn:hover {
  background: #e02851;
}

.profile-info {
  display: flex; /* 头像和信息横向排列 */
  gap: 20px; /* 弹性盒内间距 */
  align-items: center; /* 垂直居中 */
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}
.avatar-img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}
.username {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}
.logout-btn {
  padding: 5px 15px;
  border: 1px solid #f03861;
  background: #fff;
  color: #f03861;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.logout-btn:hover {
  background: #fef0f3;
}
.edit-title {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}
.form-item {
  margin-bottom: 20px;
}
.form-label {
  display: block;
  margin-bottom: 8px;
  color: #666;
  font-size: 14px;
}
.form-input {
  width: 300px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}
.save-btn {
  padding: 8px 20px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.save-btn:hover {
  background: #e02851;
}
</style>