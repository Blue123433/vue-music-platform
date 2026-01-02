// 统一返回格式
export const mockResponse = (data, code = 200, msg = "成功") => {
  return { code, msg, data };
};

// 轮播图Mock（全部使用网络图片，无本地依赖）
export const bannerMock = (type = 'music') => {
  // 按类型返回对应轮播图
  const bannerMap = {
    music: [
      { id: 1, imgUrl: 'https://picsum.photos/1200/400?music1' },
      { id: 2, imgUrl: 'https://picsum.photos/1200/400?music2' },
      { id: 3, imgUrl: 'https://picsum.photos/1200/400?music3' }
    ],
    mv: [
      { id: 1, imgUrl: 'https://picsum.photos/1200/400?mv1' },
      { id: 2, imgUrl: 'https://picsum.photos/1200/400?mv2' },
      { id: 3, imgUrl: 'https://picsum.photos/1200/400?mv3' }
    ]
  };
  return bannerMap[type] || bannerMap['music'];
};

// 音乐列表Mock（完整保留所有分类和歌曲，全部使用网络图片）
export const musicListMock = {
  "热门音乐": mockResponse([
    { 
      id: 1, 
      name: '晴天', 
      singer: '周杰伦', 
      cover: "https://picsum.photos/200/200?random=7",
      audioUrl: '/audio/qingtian.mp3'
    },
    { 
      id: 2, 
      name: '花海', 
      singer: '周杰伦', 
      cover: "https://picsum.photos/200/200?random=8",
      audioUrl: '/audio/huaHai.mp3'
    },
    { 
      id: 3, 
      name: '七里香', 
      singer: '周杰伦', 
      cover: "https://picsum.photos/200/200?random=9",
      audioUrl: '/audio/qiLiXiang.mp3'
    },
    { 
      id: 4, 
      name: '稻香', 
      singer: '周杰伦', 
      cover: "https://picsum.photos/200/200?random=10",
      audioUrl: '/audio/daoXiang.mp3'
    },
    { id: 5, name: '告白气球', singer: '周杰伦', cover: "https://picsum.photos/200/200?random=11" },
    { id: 6, name: '小幸运', singer: '田馥甄', cover: "https://picsum.photos/200/200?random=12" },
    { id: 7, name: '起风了', singer: '买辣椒也用券', cover: "https://picsum.photos/200/200?random=13" },
    { id: 8, name: '孤勇者', singer: '陈奕迅', cover: "https://picsum.photos/200/200?random=14" },
    { id: 9, name: '一路生花', singer: '温奕心', cover: "https://picsum.photos/200/200?random=15" },
    { id: 10, name: '万疆', singer: '李玉刚', cover: "https://picsum.photos/200/200?random=16" },
    { id: 11, name: '踏山河', singer: '是七叔呢', cover: "https://picsum.photos/200/200?random=17" },
    { id: 12, name: '白月光与朱砂痣', singer: '大籽', cover: "https://picsum.photos/200/200?random=18" }
  ]),
  "流行": mockResponse([
    { id: 13, name: '演员', singer: '薛之谦', cover: "https://picsum.photos/200/200?random=19", audioUrl: '/audio/yanYuan.mp3' },
    { id: 14, name: '认真的雪', singer: '薛之谦', cover: "https://picsum.photos/200/200?random=20", audioUrl: '/audio/renZhenDeXue.mp3' },
    { id: 15, name: '爱你', singer: '王心凌', cover: "https://picsum.photos/200/200?random=21" },
    { id: 16, name: '大风吹', singer: '刘惜君/王赫野', cover: "https://picsum.photos/200/200?random=22" },
    { id: 17, name: '如愿', singer: '王菲', cover: "https://picsum.photos/200/200?random=23" },
    { id: 18, name: '星辰大海', singer: '黄霄雲', cover: "https://picsum.photos/200/200?random=24" },
    { id: 19, name: '漠河舞厅', singer: '柳爽', cover: "https://picsum.photos/200/200?random=25" },
    { id: 20, name: '字字句句', singer: '张碧晨', cover: "https://picsum.photos/200/200?random=26" },
    { id: 21, name: '奢香夫人', singer: '凤凰传奇', cover: "https://picsum.photos/200/200?random=27" },
    { id: 22, name: '最炫民族风', singer: '凤凰传奇', cover: "https://picsum.photos/200/200?random=28" },
    { id: 23, name: '小苹果', singer: '筷子兄弟', cover: "https://picsum.photos/200/200?random=29" },
    { id: 24, name: '平凡之路', singer: '朴树', cover: "https://picsum.photos/200/200?random=30" }
  ]),
  "摇滚": mockResponse([
    { id: 25, name: '怒放的生命', singer: '汪峰', cover: "https://picsum.photos/200/200?random=31" },
    { id: 26, name: '海阔天空', singer: 'Beyond', cover: "https://picsum.photos/200/200?random=32" },
    { id: 27, name: '夜空中最亮的星', singer: '逃跑计划', cover: "https://picsum.photos/200/200?random=33" },
    { id: 28, name: '追梦赤子心', singer: 'GALA', cover: "https://picsum.photos/200/200?random=34" },
    { id: 29, name: '无地自容', singer: '黑豹乐队', cover: "https://picsum.photos/200/200?random=35" },
    { id: 30, name: '蓝莲花', singer: '许巍', cover: "https://picsum.photos/200/200?random=36" },
    { id: 31, name: '曾经的你', singer: '许巍', cover: "https://picsum.photos/200/200?random=37" },
    { id: 32, name: '光辉岁月', singer: 'Beyond', cover: "https://picsum.photos/200/200?random=38" },
    { id: 33, name: '活着', singer: '郝云', cover: "https://picsum.photos/200/200?random=39" },
    { id: 34, name: '私奔', singer: '郑钧', cover: "https://picsum.photos/200/200?random=40" },
    { id: 35, name: '花房姑娘', singer: '崔健', cover: "https://picsum.photos/200/200?random=41" },
    { id: 36, name: '公路之歌', singer: '痛仰乐队', cover: "https://picsum.photos/200/200?random=42" }
  ]),
  "乡村": mockResponse([
    { id: 37, name: 'Take Me Home, Country Roads', singer: 'John Denver', cover: "https://picsum.photos/200/200?random=43" },
    { id: 38, name: 'Jolene', singer: 'Dolly Parton', cover: "https://picsum.photos/200/200?random=44" },
    { id: 39, name: 'Five Hundred Miles', singer: 'The Brothers Four', cover: "https://picsum.photos/200/200?random=45" },
    { id: 40, name: 'Big Big World', singer: 'Emilia', cover: "https://picsum.photos/200/200?random=46" },
    { id: 41, name: 'Lemon Tree', singer: 'Fool\'s Garden', cover: "https://picsum.photos/200/200?random=47" },
    { id: 42, name: 'Hotel California', singer: 'Eagles', cover: "https://picsum.photos/200/200?random=48" },
    { id: 43, name: 'Yesterday', singer: 'The Beatles', cover: "https://picsum.photos/200/200?random=49" },
    { id: 44, name: 'Let It Be', singer: 'The Beatles', cover: "https://picsum.photos/200/200?random=50" },
    { id: 45, name: 'Hey Jude', singer: 'The Beatles', cover: "https://picsum.photos/200/200?random=1" },
    { id: 46, name: 'Vincent', singer: 'Don McLean', cover: "https://picsum.photos/200/200?random=2" },
    { id: 47, name: 'Sailing', singer: 'Rod Stewart', cover: "https://picsum.photos/200/200?random=3" },
    { id: 48, name: 'Casablanca', singer: 'Bertie Higgins', cover: "https://picsum.photos/200/200?random=4" }
  ]),
  "经典": mockResponse([
    { id: 49, name: '甜蜜蜜', singer: '邓丽君', cover: "https://picsum.photos/200/200?random=5" },
    { id: 50, name: '月亮代表我的心', singer: '邓丽君', cover: "https://picsum.photos/200/200?random=6" },
    { id: 51, name: '我只在乎你', singer: '邓丽君', cover: "https://picsum.photos/200/200?random=7" },
    { id: 52, name: '上海滩', singer: '叶丽仪', cover: "https://picsum.photos/200/200?random=8" },
    { id: 53, name: '一生所爱', singer: '卢冠廷', cover: "https://picsum.photos/200/200?random=9" },
    { id: 54, name: '倩女幽魂', singer: '张国荣', cover: "https://picsum.photos/200/200?random=10" },
    { id: 55, name: '沉默是金', singer: '张国荣', cover: "https://picsum.photos/200/200?random=11" },
    { id: 56, name: '当年情', singer: '张国荣', cover: "https://picsum.photos/200/200?random=12" },
    { id: 57, name: '铁血丹心', singer: '罗文/甄妮', cover: "https://picsum.photos/200/200?random=13" },
    { id: 58, name: '万水千山总是情', singer: '汪明荃', cover: "https://picsum.photos/200/200?random=14" },
    { id: 59, name: '沧海一声笑', singer: '许冠杰', cover: "https://picsum.photos/200/200?random=15" },
    { id: 60, name: '追梦人', singer: '凤飞飞', cover: "https://picsum.photos/200/200?random=16" }
  ]),
  "民谣": mockResponse([
    { id: 61, name: '成都', singer: '赵雷', cover: "https://picsum.photos/200/200?random=17" },
    { id: 62, name: '南方姑娘', singer: '赵雷', cover: "https://picsum.photos/200/200?random=18" },
    { id: 63, name: '我记得', singer: '赵雷', cover: "https://picsum.photos/200/200?random=19" },
    { id: 64, name: '南山南', singer: '马頔', cover: "https://picsum.photos/200/200?random=20" },
    { id: 65, name: '董小姐', singer: '宋冬野', cover: "https://picsum.photos/200/200?random=21" },
    { id: 66, name: '安和桥', singer: '宋冬野', cover: "https://picsum.photos/200/200?random=22" },
    { id: 67, name: '理想三旬', singer: '陈鸿宇', cover: "https://picsum.photos/200/200?random=23" },
    { id: 68, name: '春风十里', singer: '鹿先森乐队', cover: "https://picsum.photos/200/200?random=24" },
    { id: 69, name: '莉莉安', singer: '宋冬野', cover: "https://picsum.photos/200/200?random=25" },
    { id: 70, name: '走马', singer: '陈粒', cover: "https://picsum.photos/200/200?random=26" },
    { id: 71, name: '奇妙能力歌', singer: '陈粒', cover: "https://picsum.photos/200/200?random=27" },
    { id: 72, name: '鼓楼', singer: '赵雷', cover: "https://picsum.photos/200/200?random=28" }
  ]),
  "电音": mockResponse([
    { id: 73, name: 'Faded', singer: 'Alan Walker', cover: "https://picsum.photos/200/200?random=29" },
    { id: 74, name: 'Alone', singer: 'Alan Walker', cover: "https://picsum.photos/200/200?random=30" },
    { id: 75, name: 'The Nights', singer: 'Avicii', cover: "https://picsum.photos/200/200?random=31" },
    { id: 76, name: 'Wake Me Up', singer: 'Avicii', cover: "https://picsum.photos/200/200?random=32" },
    { id: 77, name: 'Closer', singer: 'The Chainsmokers', cover: "https://picsum.photos/200/200?random=33" },
    { id: 78, name: 'Something Just Like This', singer: 'The Chainsmokers', cover: "https://picsum.photos/200/200?random=34" },
    { id: 79, name: 'On My Way', singer: 'Alan Walker', cover: "https://picsum.photos/200/200?random=35" },
    { id: 80, name: 'Unity', singer: 'TheFatRat', cover: "https://picsum.photos/200/200?random=36" },
    { id: 81, name: 'The Spectre', singer: 'Alan Walker', cover: "https://picsum.photos/200/200?random=37" },
    { id: 82, name: 'Levels', singer: 'Avicii', cover: "https://picsum.photos/200/200?random=38" },
    { id: 83, name: 'Roses', singer: 'The Chainsmokers', cover: "https://picsum.photos/200/200?random=39" },
    { id: 84, name: 'Monody', singer: 'TheFatRat', cover: "https://picsum.photos/200/200?random=40" }
  ]),
};

// MV列表Mock（完整保留所有分类和MV，全部使用网络图片）
export const mvListMock = {
  "热门MV": mockResponse([
    { id: 1, name: '晴天MV', singer: '周杰伦', cover: "https://picsum.photos/300/180?random=41" },
    { id: 2, name: '花海MV', singer: '周杰伦', cover: "https://picsum.photos/300/180?random=42" },
    { id: 3, name: '七里香MV', singer: '周杰伦', cover: "https://picsum.photos/300/180?random=43" },
    { id: 4, name: '稻香MV', singer: '周杰伦', cover: "https://picsum.photos/300/180?random=44" },
    { id: 5, name: '告白气球MV', singer: '周杰伦', cover: "https://picsum.photos/300/180?random=45" },
    { id: 6, name: '小幸运MV', singer: '田馥甄', cover: "https://picsum.photos/300/180?random=46" },
    { id: 7, name: '起风了MV', singer: '买辣椒也用券', cover: "https://picsum.photos/300/180?random=47" },
    { id: 8, name: '孤勇者MV', singer: '陈奕迅', cover: "https://picsum.photos/300/180?random=48" },
    { id: 9, name: '一路生花MV', singer: '温奕心', cover: "https://picsum.photos/300/180?random=49" },
    { id: 10, name: '万疆MV', singer: '李玉刚', cover: "https://picsum.photos/300/180?random=50" },
    { id: 11, name: '踏山河MV', singer: '是七叔呢', cover: "https://picsum.photos/300/180?random=1" },
    { id: 12, name: '白月光与朱砂痣MV', singer: '大籽', cover: "https://picsum.photos/300/180?random=2" }
  ]),
  "华语MV": mockResponse([
    { id: 13, name: '演员MV', singer: '薛之谦', cover: "https://picsum.photos/300/180?random=3" },
    { id: 14, name: '认真的雪MV', singer: '薛之谦', cover: "https://picsum.photos/300/180?random=4" },
    { id: 15, name: '爱你MV', singer: '王心凌', cover: "https://picsum.photos/300/180?random=5" },
    { id: 16, name: '大风吹MV', singer: '刘惜君/王赫野', cover: "https://picsum.photos/300/180?random=6" },
    { id: 17, name: '如愿MV', singer: '王菲', cover: "https://picsum.photos/300/180?random=7" },
    { id: 18, name: '星辰大海MV', singer: '黄霄雲', cover: "https://picsum.photos/300/180?random=8" },
    { id: 19, name: '漠河舞厅MV', singer: '柳爽', cover: "https://picsum.photos/300/180?random=9" },
    { id: 20, name: '字字句句MV', singer: '张碧晨', cover: "https://picsum.photos/300/180?random=10" },
    { id: 21, name: '奢香夫人MV', singer: '凤凰传奇', cover: "https://picsum.photos/300/180?random=11" },
    { id: 22, name: '最炫民族风MV', singer: '凤凰传奇', cover: "https://picsum.photos/300/180?random=12" },
    { id: 23, name: '小苹果MV', singer: '筷子兄弟', cover: "https://picsum.photos/300/180?random=13" },
    { id: 24, name: '平凡之路MV', singer: '朴树', cover: "https://picsum.photos/300/180?random=14" }
  ]),
  "欧美MV": mockResponse([
    { id: 25, name: 'Shape of You MV', singer: 'Ed Sheeran', cover: "https://picsum.photos/300/180?random=15" },
    { id: 26, name: 'Perfect MV', singer: 'Ed Sheeran', cover: "https://picsum.photos/300/180?random=16" },
    { id: 27, name: 'Blinding Lights MV', singer: 'The Weeknd', cover: "https://picsum.photos/300/180?random=17" },
    { id: 28, name: 'Uptown Funk MV', singer: 'Mark Ronson', cover: "https://picsum.photos/300/180?random=18" },
    { id: 29, name: 'Cruel Summer MV', singer: 'Taylor Swift', cover: "https://picsum.photos/300/180?random=19" },
    { id: 30, name: 'Anti-Hero MV', singer: 'Taylor Swift', cover: "https://picsum.photos/300/180?random=20" },
    { id: 31, name: 'As It Was MV', singer: 'Harry Styles', cover: "https://picsum.photos/300/180?random=21" },
    { id: 32, name: 'Flowers MV', singer: 'Miley Cyrus', cover: "https://picsum.photos/300/180?random=22" },
    { id: 33, name: 'Levitating MV', singer: 'Dua Lipa', cover: "https://picsum.photos/300/180?random=23" },
    { id: 34, name: 'Watermelon Sugar MV', singer: 'Harry Styles', cover: "https://picsum.photos/300/180?random=24" },
    { id: 35, name: 'Bad Guy MV', singer: 'Billie Eilish', cover: "https://picsum.photos/300/180?random=25" },
    { id: 36, name: 'Shut Down MV', singer: 'BLACKPINK', cover: "https://picsum.photos/300/180?random=26" }
  ]),
  "日韩MV": mockResponse([
    { id: 37, name: 'Lemon MV', singer: '米津玄师', cover: "https://picsum.photos/300/180?random=27" },
    { id: 38, name: 'Flower MV', singer: 'Jisoo', cover: "https://picsum.photos/300/180?random=28" },
    { id: 39, name: 'Dynamite MV', singer: 'BTS', cover: "https://picsum.photos/300/180?random=29" },
    { id: 40, name: 'Stay MV', singer: 'The Kid LAROI', cover: "https://picsum.photos/300/180?random=30" },
    { id: 41, name: 'Love Dive MV', singer: 'IVE', cover: "https://picsum.photos/300/180?random=31" },
    { id: 42, name: 'After Like MV', singer: 'IVE', cover: "https://picsum.photos/300/180?random=32" },
    { id: 43, name: 'S-Class MV', singer: 'Stray Kids', cover: "https://picsum.photos/300/180?random=33" },
    { id: 44, name: 'Super Shy MV', singer: 'NewJeans', cover: "https://picsum.photos/300/180?random=34" },
    { id: 45, name: 'Cupid MV', singer: 'FIFTY FIFTY', cover: "https://picsum.photos/300/180?random=35" },
    { id: 46, name: 'Tomboy MV', singer: '(G)I-DLE', cover: "https://picsum.photos/300/180?random=36" },
    { id: 47, name: 'Ditto MV', singer: 'NewJeans', cover: "https://picsum.photos/300/180?random=37" },
    { id: 48, name: 'Pink Venom MV', singer: 'BLACKPINK', cover: "https://picsum.photos/300/180?random=38" }
  ]),
  "经典MV": mockResponse([
    { id: 49, name: 'Yesterday Once More MV', singer: 'Carpenters', cover: "https://picsum.photos/300/180?random=39" },
    { id: 50, name: 'My Heart Will Go On MV', singer: 'Celine Dion', cover: "https://picsum.photos/300/180?random=40" },
    { id: 51, name: 'Beat It MV', singer: 'Michael Jackson', cover: "https://picsum.photos/300/180?random=41" },
    { id: 52, name: 'Billie Jean MV', singer: 'Michael Jackson', cover: "https://picsum.photos/300/180?random=42" },
    { id: 53, name: 'Thriller MV', singer: 'Michael Jackson', cover: "https://picsum.photos/300/180?random=43" },
    { id: 54, name: 'I Will Always Love You MV', singer: 'Whitney Houston', cover: "https://picsum.photos/300/180?random=44" },
    { id: 55, name: 'Careless Whisper MV', singer: 'George Michael', cover: "https://picsum.photos/300/180?random=45" },
    { id: 56, name: 'Hotel California MV', singer: 'Eagles', cover: "https://picsum.photos/300/180?random=46" },
    { id: 57, name: 'Sweet Child O\' Mine MV', singer: 'Guns N\' Roses', cover: "https://picsum.photos/300/180?random=47" },
    { id: 58, name: 'Bohemian Rhapsody MV', singer: 'Queen', cover: "https://picsum.photos/300/180?random=48" },
    { id: 59, name: 'Smells Like Teen Spirit MV', singer: 'Nirvana', cover: "https://picsum.photos/300/180?random=49" },
    { id: 60, name: 'November Rain MV', singer: 'Guns N\' Roses', cover: "https://picsum.photos/300/180?random=50" }
  ]),
  "民谣MV": mockResponse([
    { id: 61, name: '成都MV', singer: '赵雷', cover: "https://picsum.photos/300/180?random=1" },
    { id: 62, name: '南方姑娘MV', singer: '赵雷', cover: "https://picsum.photos/300/180?random=2" },
    { id: 63, name: '我记得MV', singer: '赵雷', cover: "https://picsum.photos/300/180?random=3" },
    { id: 64, name: '南山南MV', singer: '马頔', cover: "https://picsum.photos/300/180?random=4" },
    { id: 65, name: '董小姐MV', singer: '宋冬野', cover: "https://picsum.photos/300/180?random=5" },
    { id: 66, name: '安和桥MV', singer: '宋冬野', cover: "https://picsum.photos/300/180?random=6" },
    { id: 67, name: '理想三旬MV', singer: '陈鸿宇', cover: "https://picsum.photos/300/180?random=7" },
    { id: 68, name: '春风十里MV', singer: '鹿先森乐队', cover: "https://picsum.photos/300/180?random=8" },
    { id: 69, name: '莉莉安MV', singer: '宋冬野', cover: "https://picsum.photos/300/180?random=9" },
    { id: 70, name: '走马MV', singer: '陈粒', cover: "https://picsum.photos/300/180?random=10" },
    { id: 71, name: '奇妙能力歌MV', singer: '陈粒', cover: "https://picsum.photos/300/180?random=11" },
    { id: 72, name: '鼓楼MV', singer: '赵雷', cover: "https://picsum.photos/300/180?random=12" }
  ]),
  "电音MV": mockResponse([
    { id: 73, name: 'Faded MV', singer: 'Alan Walker', cover: "https://picsum.photos/300/180?random=13" },
    { id: 74, name: 'Alone MV', singer: 'Alan Walker', cover: "https://picsum.photos/300/180?random=14" },
    { id: 75, name: 'The Nights MV', singer: 'Avicii', cover: "https://picsum.photos/300/180?random=15" },
    { id: 76, name: 'Wake Me Up MV', singer: 'Avicii', cover: "https://picsum.photos/300/180?random=16" },
    { id: 77, name: 'Closer MV', singer: 'The Chainsmokers', cover: "https://picsum.photos/300/180?random=17" },
    { id: 78, name: 'Something Just Like This MV', singer: 'The Chainsmokers', cover: "https://picsum.photos/300/180?random=18" },
    { id: 79, name: 'On My Way MV', singer: 'Alan Walker', cover: "https://picsum.photos/300/180?random=19" },
    { id: 80, name: 'Unity MV', singer: 'TheFatRat', cover: "https://picsum.photos/300/180?random=20" },
    { id: 81, name: 'The Spectre MV', singer: 'Alan Walker', cover: "https://picsum.photos/300/180?random=21" },
    { id: 82, name: 'Levels MV', singer: 'Avicii', cover: "https://picsum.photos/300/180?random=22" },
    { id: 83, name: 'Roses MV', singer: 'The Chainsmokers', cover: "https://picsum.photos/300/180?random=23" },
    { id: 84, name: 'Monody MV', singer: 'TheFatRat', cover: "https://picsum.photos/300/180?random=24" }
  ]),
};

// 歌曲详情Mock（保留原有详情，使用网络图片）
// src/mock/mockData.js
// 可选：通用响应体包装方法（若你不需要可删除，不影响 songDetailMock 功能）


// 核心：songDetailMock 完整定义（导出 + 完整数据 + 兼容处理 + 兜底逻辑）
export const songDetailMock = (songId) => {
  // 1. 定义完整的歌曲映射表，包含所有必要字段（可根据你的需求扩展/修改）
  const songMap = {
    // 歌曲1
    1: {
      id: 1,
      name: '晴天',
      singer: '周杰伦',
      cover: 'https://picsum.photos/200/200?song1', // 随机封面图，稳定可用
      lyricist: '周杰伦',
      composer: '周杰伦',
      lyric: '故事的小黄花\n从出生那年就飘着\n童年的荡秋千\n随记忆一直晃到现在\n吹着前奏望着天空\n我想起花瓣试着掉落\n为你翘课的那一天\n花落的那一天\n教室的那一间\n我怎么看不见\n消失的下雨天\n我好想再淋一遍',
      audioUrl: require('../assets/audio/Dream_It_Possible.flac') // 可播放公开音频
    },
    // 歌曲2
    2: {
      id: 2,
      name: '花海',
      singer: '周杰伦',
      cover: 'https://picsum.photos/200/200?song2',
      lyricist: '古小力/黄凌嘉',
      composer: '周杰伦',
      lyric: '静止了 所有的花开\n遥远了 清晰了爱\n天郁闷 爱却很喜欢\n那时候 我不懂 这叫爱\n你喜欢 站在那窗台\n你好久 都没再来\n彩色的时间染上空白\n是你流的泪晕开\n不要你离开\n距离隔不开\n思念变成海\n在窗外进不来\n原谅说太快\n爱成了阻碍\n手中的风筝放太快 回不来',
      audioUrl: 'https://www.bensound.com/bensound-music/bensound-creativeminds.mp3'
    },
    // 歌曲3
    3: {
      id: 3,
      name: '七里香',
      singer: '周杰伦',
      cover: 'https://picsum.photos/200/200?song3',
      lyricist: '方文山',
      composer: '周杰伦',
      lyric: '窗外的麻雀 在电线杆上多嘴\n你说这一句 很有夏天的感觉\n手中的铅笔 在纸上来来回回\n我用几行字形容你是我的谁\n秋刀鱼的滋味 猫跟你都想了解\n初恋的香味 就这样被我们寻回\n那温暖的阳光 像刚摘的鲜艳草莓\n你说你舍不得吃掉 这一种感觉',
      audioUrl: 'https://www.bensound.com/bensound-music/bensound-pianomoment.mp3'
    },
    // 歌曲4
    4: {
      id: 4,
      name: '稻香',
      singer: '周杰伦',
      cover: 'https://picsum.photos/200/200?song4',
      lyricist: '周杰伦',
      composer: '周杰伦',
      lyric: '对这个世界如果你有太多的抱怨\n跌倒了 就不敢继续往前走\n为什么 人要这么的脆弱 堕落\n请你打开电视看看\n多少人为生命在努力勇敢的走下去\n我们是不是该知足\n珍惜一切 就算没有拥有\n还记得你说家是唯一的城堡\n随着稻香河流继续奔跑\n微微笑 小时候的梦我知道',
      audioUrl: 'https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3'
    }
  };

  // 2. 兼容处理：统一 songId 类型（避免数字/字符串类型不匹配导致查询失败）
  // 无论传入的是数字（1）还是字符串（'1'），都能正确匹配
  const targetSongId = String(songId);

  // 3. 逻辑处理：返回对应歌曲，若未匹配到则返回默认歌曲（id=1），避免返回 undefined
  const targetSong = songMap[targetSongId] || songMap['1'];

  // 4. 返回有效歌曲数据
  return targetSong;
};
// src/mock/mockData.js
// （在你原有 mock 代码基础上，添加以下 MV 详情 Mock 方法）
export const mvDetailMock = (mvId) => {
  // 沿用你定义的 MV 数据结构，确保字段一致
  const mvMap = {
    1: {
      id: 1,
      name: '晴天MV',
      singer: '周杰伦',
      cover: 'https://picsum.photos/800/450?mv1',
      desc: '《晴天》MV讲述了一段青涩的校园爱情故事，画面清新治愈，是周杰伦经典MV之一。',
      // 本地视频 / 在线测试视频 二选一
      // videoUrl: '/video/qingtian_mv.mp4', // 本地视频（public/video/下存放）
      videoUrl: require('../assets/video/action_20250923004440838_sys.mp4')
    },
    2: {
      id: 2,
      name: '花海MV',
      singer: '周杰伦',
      cover: 'https://picsum.photos/800/450?mv2',
      desc: '《花海》MV远赴冲绳拍摄，海边的场景搭配温柔的旋律，氛围感拉满。',
      // videoUrl: '/video/huaHai_mv.mp4',
      videoUrl: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_5MB.mp4'
    },
    3: {
      id: 3,
      name: '七里香MV',
      singer: '周杰伦',
      cover: 'https://picsum.photos/800/450?mv3',
      desc: '《七里香》MV以夏日校园为背景，充满青春的气息，是无数人的青春回忆。',
      // videoUrl: '/video/qiLiXiang_mv.mp4',
      videoUrl: 'https://test-videos.co.uk/vids/elephants/mp4/h264/720/Elephants_720_10s_4MB.mp4'
    }
  };

  // 兼容数字/字符串 ID，和 songDetailMock 逻辑一致
  const targetMvId = String(mvId);
  // 兜底返回 ID=1 的 MV，避免无数据
  return mvMap[targetMvId] || mvMap['1'];
};

// src/mock/mockData.js
// 用户 Mock 数据（可自定义账号密码，支持多用户）
export const userMockData = [
  {
    id: 1,
    username: 'admin', // 账号
    password: '123456', // 密码
    nickname: '管理员', // 昵称（供个人中心显示）
    avatar: 'https://picsum.photos/100/100?user1', // 头像（供个人中心显示）
    phone: '13800138000', // 可选：个人中心展示信息
    email: 'admin@example.com'
  },
  {
    id: 2,
    username: 'user01',
    password: '123456',
    nickname: '普通用户',
    avatar: 'https://picsum.photos/100/100?user2',
    phone: '13900139000',
    email: 'user01@example.com'
  }
];


export const playlistMock = mockResponse([
  { id: 1, name: '我的最爱', songs: [] },
  { id: 2, name: '怀旧金曲', songs: [] }
]);

// src/mock/mockData.js
// 用户歌单列表 mock 方法（初始兜底数据）
export const userPlaylistsMock = () => {
  return [
    { id: 1, name: '我的最爱', songs: [
      { id: 1, name: '晴天', singer: '周杰伦', cover: 'https://picsum.photos/200/200?song1' }
    ]},
    { id: 2, name: '怀旧金曲', songs: [] },
    { id: 3, name: '治愈系音乐', songs: [] }
  ];
};

// src/mock/mockData.js
// 歌单详情 mock 方法（兜底数据，和 userPlaylistsMock 数据对齐）
export const playlistDetailMock = (playlistId) => {
  const playlistMap = {
    1: {
      id: 1,
      name: '我的最爱',
      songs: [
        { id: 1, name: '晴天', singer: '周杰伦', cover: 'https://picsum.photos/200/200?song1' },
        { id: 2, name: '花海', singer: '周杰伦', cover: 'https://picsum.photos/200/200?song2' },
        { id: 3, name: '七里香', singer: '周杰伦', cover: 'https://picsum.photos/200/200?song3' }
      ]
    },
    2: {
      id: 2,
      name: '怀旧金曲',
      songs: []
    },
    3: {
      id: 3,
      name: '治愈系音乐',
      songs: []
    }
  };
  // 兼容数字/字符串 ID，和其他 mock 方法逻辑一致
  const targetId = String(playlistId);
  // 兜底返回 ID=1 的歌单
  return playlistMap[targetId] || playlistMap['1'];
};

// mockData.js 中
export const loginMock = (username, password) => {
  // 示例逻辑：模拟登录验证
  if (username === 'admin' && password === '123456') {
    return mockResponse({ token: 'fake_token_123456' });
  }
  return mockResponse({}, 401, '账号或密码错误');
};