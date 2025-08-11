


          
# LoveMusic 爱音乐项目

## 项目介绍
LoveMusic是一个基于Uniapp开发的跨平台音乐应用，支持H5、安卓和微信小程序。应用提供了音乐播放、下载、歌单管理等功能，采用现代化界面设计，蓝色渐变主题配合状态色彩，打造流畅的用户体验。

## 运行要求
1. 本项目需要配合**SpiderHello服务**才能正常获取音乐数据
2. 确保已安装Uniapp开发环境
3. 使用HBuilderX或其他Uniapp支持的IDE打开项目
4. 编译运行到对应平台

## 项目结构
```
├── App.vue                 // 应用入口文件
├── components/             // 组件目录
│   ├── MusicPlayer/        // 音乐播放器组件
│   ├── MusicList/          // 音乐列表组件
│   ├── MusicDownloader/    // 音乐下载组件
│   └── ...
├── pages/                  // 页面目录
│   ├── index/              // 首页
│   └── my/                 // 我的页面
├── static/                 // 静态资源
│   ├── images/             // 图片资源
│   ├── iconfont/           // 字体图标
│   └── utils/              // 工具函数
└── ...
```

## 页面预览
以下是应用主要页面的截图（每张图片大小为100px）：

### 首页
![首页](static/images/index.png)

### 我的页面
![我的页面](static/images/my.png)

### 播放页面
![播放页面](static/images/play.png)

## 使用说明
1. 安装依赖：在项目根目录执行 `npm install`
2. 配置SpiderHello服务地址：修改 `static/utils/api.js` 中的API baseURL
3. 编译运行：在HBuilderX中选择对应平台运行

## 功能特点
- 音乐播放、暂停、上一首、下一首
- 音乐进度调整
- 播放模式切换（顺序播放、随机播放、单曲循环）
- 音乐下载功能
- 个人中心
- 版本更新检测

## 技术栈
- 前端框架：Uniapp
- 开发语言：Vue3 (setup语法糖)
- CSS预处理器：SCSS
- 图标库：iconfont

## 开源说明
- 本项目完全免费开源，可用于个人学习和商业用途
- 允许自由修改、二次开发和分发
- 保留项目原始版权信息即可

## 技术支持
- 提供免费技术支持和维护更新
- 关注项目更新，第一时间获取最新动态版本
- 如有问题或建议，请联系wx：duyanbz

© 2023 LoveMusic 爱音乐项目. 保留所有权利。
        