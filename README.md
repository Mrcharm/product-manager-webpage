# KimiAgent+ 产品网站

KimiAgent+ 是一款面向未来的智能助手产品展示网站，通过极简设计和流畅的交互体验，展示产品的核心功能和价值主张。

## 🌐 在线访问

**GitHub Pages 地址**: https://[your-username].github.io/product-manager-webpage/

## ✨ 功能特性

### 页面结构
- **首页 (index.html)**: 产品主入口，包含中央输入框和功能展示
- **功能演示页 (features.html)**: 详细展示六大Agent功能
- **关于页 (about.html)**: 产品介绍、核心优势和使用场景

### 设计特点
- 🎨 **深色主题**: 主色调 #1a1a2e，强调色 #4f46e5
- 📱 **响应式设计**: 完美适配桌面端、平板和移动设备
- ⚡ **流畅动画**: 平滑滚动和交互动效
- 🎯 **极简风格**: 参考 Kimi.com 的设计理念

### 交互功能
- 📁 拖拽文件上传
- 💬 示例问题快速输入
- 🏷️ 使用场景标签切换
- 📱 移动端侧边菜单
- 🔔 Toast 消息提示

## 🚀 快速开始

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/[your-username]/product-manager-webpage.git

# 进入项目目录
cd product-manager-webpage

# 启动本地服务器
python -m http.server 8000
# 或
npx serve .

# 在浏览器中访问 http://localhost:8000
```

### 部署到 GitHub Pages

1. Fork 本仓库到您的 GitHub 账户
2. 进入仓库 Settings → Pages
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "main"，文件夹选择 "/ (root)"
5. 保存后等待几分钟，即可通过提供的链接访问

## 📁 项目结构

```
product-manager-webpage/
├── index.html          # 首页
├── features.html       # 功能演示页
├── about.html          # 关于页
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # 交互脚本
├── images/             # 图片资源
└── README.md           # 项目说明
```

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **样式**: 自定义 CSS，CSS 变量
- **字体**: Inter (Google Fonts)
- **图标**: SVG 图标
- **部署**: GitHub Pages

## 📱 响应式断点

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px
- Small Mobile: < 480px

## 🎨 颜色方案

```css
--primary-bg: #1a1a2e      /* 主背景色 */
--secondary-bg: #16213e    /* 次背景色 */
--accent-color: #4f46e5    /* 强调色 */
--text-primary: #ffffff    /* 主文字色 */
--text-secondary: #a0aec0  /* 次文字色 */
```

## 🔧 自定义配置

### 修改品牌信息
编辑 `index.html` 中的以下内容：
```html
<div class="logo">
    <div class="logo-icon">K</div>
    <span>KimiAgent+</span>
</div>
```

### 修改颜色主题
编辑 `css/style.css` 中的 CSS 变量：
```css
:root {
    --primary-bg: #1a1a2e;
    --accent-color: #4f46e5;
    /* ... */
}
```

## 📝 更新日志

### v1.0.0 (2026-03-23)
- ✨ 初始版本发布
- 🎨 深色主题设计
- 📱 响应式布局
- 🚀 三大核心页面

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License © 2026 KimiAgent+

---

**Made with ❤️ by KimiAgent+ Team**
