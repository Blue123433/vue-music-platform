<template>
  <div class="login-page">
    <div class="login-box">
      <h2 class="login-title">用户登录</h2>
      <!-- 账号 -->
      <div class="form-item">
        <label class="form-label">账号：</label>
        <input type="text" v-model="username" placeholder="请输入账号" class="form-input">
      </div>
      <!-- 密码 -->
      <div class="form-item">
        <label class="form-label">密码：</label>
        <input type="password" v-model="password" placeholder="请输入密码" class="form-input">
      </div>
      <button class="login-btn" @click="handleLogin">登录</button>
    </div>
  </div>
</template>

<script>
import { userMockData } from '../mock/mockData.js';

export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    handleLogin() {
      // 非空校验
      if (!this.username || !this.password) {
        alert('账号和密码不能为空！')
        return
      }

      // 账号密码校验
      // Array.find()：遍历userMockData，返回第一个满足条件的用户对象
      const validUser = userMockData.find(user => 
        user.username === this.username && user.password === this.password
      );

      if (validUser) {
        // 登录成功 存储登录状态 + 用户信息
        localStorage.setItem('isLogin', 'true');
        localStorage.setItem('currentUser', JSON.stringify(validUser));
        // 触发storage事件，通知其他组件更新登录状态
        window.dispatchEvent(new Event('storage'));
        alert(`登录成功！欢迎你，${validUser.nickname || validUser.username}！`);
        this.$router.push('/home');

        // 清空
        this.username = '';
        this.password = '';
      } else {
        // 登录失败
        alert('账号或密码错误，请重新输入！');
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  /* 高度：视口高度 - 导航栏高度（60px） */
  height: calc(100vh - 60px);
  background: #f5f5f5;
}
.login-box {
  width: 400px;
  padding: 40px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.login-title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 20px;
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
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}
.login-btn {
  width: 100%;
  padding: 12px;
  border: none;
  background: #f03861;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.login-btn:hover {
  background: #e02851;
}
</style>