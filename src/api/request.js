import axios from "axios";
// 引入Mock数据
import * as mockData from "../mock/mockData";

// @@@@@@@@@@@@@@@@@@@@@@@@@@@@改成false
const USE_MOCK = true;

// @@@@@@@@@@@@@@@@@@@@@@@@@@@@替换成接口的基础地址
const service = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000, // 请求超时时间
});

// 请求拦截器（登录后带token）
service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器
service.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);

// 封装请求函数
export const request = {
  // GET请求
  get: (url, params = {}) => {
    if (USE_MOCK) {
      return new Promise((resolve) => {
        setTimeout(() => {
          // 按URL匹配Mock数据
          if (url.includes("banner")) resolve(mockData.bannerMock[params.type]);
          if (url.includes("music")) resolve(mockData.musicListMock[params.category] || mockData.musicListMock['热门音乐']);
          if (url.includes("mv")) resolve(mockData.mvListMock[params.category] || mockData.mvListMock['热门MV']);
          resolve({ code: 200, msg: "成功", data: [] });
        }, 300);
      });
    } else {
      return service.get(url, { params });
    }
  },

  // POST请求
  post: (url, data = {}) => {
    if (USE_MOCK) {
      return new Promise((resolve) => {
        setTimeout(() => {
          if (url.includes("login")) resolve(mockData.loginMock(data.username, data.password));
          if (url.includes("playlist/create")) resolve(mockData.playlistMock.create(data.name));
          if (url.includes("playlist/addSong")) resolve(mockData.playlistMock.addSong);
          resolve({ code: 200, msg: "成功", data: {} });
        }, 300);
      });
    } else {
      return service.post(url, data);
    }
  },

  // DELETE请求
  delete: (url, params = {}) => {
    if (USE_MOCK) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ code: 200, msg: "删除成功", data: {} });
        }, 300);
      });
    } else {
      return service.delete(url, { params });
    }
  },
};