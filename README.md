# sky.hachile.org

Skyblue Mornbreeze 的小马身份导航页。滚轮缩放，拖动地图，点击云中城阅读个人简介，点击探险丛林前往 Bronymap。[桌面地图](https://sky.hachile.org/)和[手机版旅行指南](https://sky.hachile.org/m/)共用 12 个入口。黑色地名可以点击，灰色地名用于辨认地形。

## 浏览地图

- 右上角切换语言。简体中文使用根路径，繁體中文、English、日本語、한국어、Deutsch、Français 和 Italiano 依次使用 `/fz/`、`/en/`、`/ja/`、`/ko/`、`/de/`、`/fr/` 和 `/it/`。手机路径在语言之前加 `/m`。
- 地图保留 `background.png` 底图，在浏览器中结合 `newnewmap.png` 的线条细节显示。用天蓝色独角光标指向城镇，可以看到地标亮起。天角海上有海鸟，林间有萤火，星空和城堡尖塔会闪光。地图和弹窗响应系统的“减少动态效果”设置。
- 播放器使用 YouTube 官方嵌入，首曲为 Equestria's Finest。浏览器如果拦截有声自动播放，点播放按钮即可。收起播放器会暂停音乐，曲名可打开站外音乐页面。
- 地名和入口在 `places.js`，文字排版在 `atlas.js`。修改简繁体标注时要检查本地字体子集是否包含新字。

## 本地预览

联系方式来自根目录的 `index.html`。发布前核实链接实际指向的账号，并检查桌面和手机版的联系窗口。

用 Node.js 24 生成 GitHub Pages 使用的静态文件。无需安装 npm 依赖。

```powershell
node --test
node build.mjs
python -m http.server 4173 --directory _site
```

地图原画见 [Derpibooru #1067179](https://derpibooru.org/images/1067179)。中文手写体使用[霞鹜文楷](https://github.com/lxgw/LxgwWenKai)的本地子集 AtlasKai，按 [SIL OFL 1.1](fx/WenKai-OFL.txt) 分发。第三方插画、字体和音乐的权利归各自权利人。详见[许可说明](LICENSE)。
