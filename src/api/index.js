import { request } from "./request";

// 首页相关
export const getBanner = (type) => request.get("/banner", { type });
export const getMusicList = (category) => request.get("/music", { category });
export const getMvList = (category) => request.get("/mv", { category });

// 登录相关
export const login = (username, password) => request.post("/user/login", { username, password });

// 歌曲相关
export const getSongDetail = (id) => request.get("/song/detail", { id });

// 歌单相关
export const getPlaylistList = () => request.get("/playlist/list");
export const createPlaylist = (name) => request.post("/playlist/create", { name });
export const deletePlaylist = (id) => request.delete("/playlist/delete", { id });
export const getPlaylistDetail = (id) => request.get("/playlist/detail", { id });
export const addSongToPlaylist = (songId) => 
  request.post("/songList/addsongList", { songId });
export const removeSongFromPlaylist = (playlistId, songId) => 
  request.delete("/playlist/removeSong", { playlistId, songId });