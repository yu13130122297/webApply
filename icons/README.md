# 图标文件说明

此目录需要包含以下三个 PNG 图标文件：

## 必需文件

1. **icon16.png** - 16x16 像素
2. **icon48.png** - 48x48 像素
3. **icon128.png** - 128x128 像素

## 快速获取图标

### 方式1：在线生成（推荐）

访问以下网站生成图标：

- [favicon.io](https://favicon.io/) - 输入文字生成图标
- [Canva](https://www.canva.com/) - 免费设计工具
- [Flaticon](https://www.flaticon.com/) - 下载免费图标素材

### 方式2：使用设计软件

使用 Photoshop、Paint.NET、GIMP 等软件设计图标。

## 图标设计建议

建议使用以下设计元素：
- 📝 笔和纸图标
- 📋 剪贴板图标
- ✏️ 填表图标
- 🤖 机器人图标

颜色建议：蓝色系 (#3b82f6) 与插件主题保持一致。

## 临时解决方案

在获得正式图标之前，你可以：

1. 使用任何现有的 16x16、48x48、128x128 的 PNG 图片临时替代
2. 或将以下 SVG 转换为 PNG：

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect x="10" y="10" width="108" height="108" rx="20" fill="#3b82f6"/>
  <path d="M35 50 h58 v8 h-58 z" fill="white"/>
  <path d="M35 70 h38 v8 h-38 z" fill="white"/>
  <path d="M85 70 l-15 15 l-8 -8" fill="none" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

使用在线工具如 [SVGtoPNG](https://svgtopng.com/) 将 SVG 转换为 PNG。
