# 🚀 KimiAgent+ 网站部署指南

## 📦 交付物清单

已完成的前端代码包含以下文件：

```
website_kimi_agent/
├── index.html              # 首页 - 中央输入框 + 功能展示
├── features.html           # 功能演示页 - 六大Agent详细展示
├── about.html              # 关于页 - 产品介绍/优势/场景
├── css/
│   └── style.css           # 完整样式文件 (35KB+)
├── js/
│   └── main.js             # 交互脚本 (17KB+)
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions 自动部署配置
├── README.md               # 项目说明文档
└── LICENSE                 # MIT 许可证
```

## 🌐 GitHub Pages 部署步骤

### 1. 创建 GitHub 仓库

```bash
# 在 GitHub 上创建名为 product-manager-webpage 的仓库
# 或者使用 GitHub CLI:
gh repo create product-manager-webpage --public --description "KimiAgent+ 产品展示网站"
```

### 2. 初始化本地仓库并推送

```bash
# 进入项目目录
cd website_kimi_agent

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: KimiAgent+ product website"

# 关联远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/product-manager-webpage.git

# 推送到 main 分支
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

1. 访问 `https://github.com/YOUR_USERNAME/product-manager-webpage`
2. 点击 **Settings** 标签
3. 左侧菜单选择 **Pages**
4. **Source** 部分选择 **Deploy from a branch**
5. **Branch** 选择 **main**，文件夹选择 **/(root)**
6. 点击 **Save**

### 4. 查看部署状态

- 进入仓库的 **Actions** 标签页
- 等待部署工作流完成（约 1-2 分钟）
- 完成后会显示绿色 ✓

### 5. 访问网站

部署完成后，网站将可以通过以下地址访问：

```
https://YOUR_USERNAME.github.io/product-manager-webpage/
```

## 🔄 自动部署

已配置 GitHub Actions，每次推送到 main 分支时会自动重新部署。

## 🎨 网站特性

### 首页 (index.html)
- ✅ 顶部导航栏（Logo + 功能导航 + 用户入口）
- ✅ 中央大输入框（主标题 + 副标题 + 文件上传）
- ✅ 拖拽上传区域
- ✅ 示例问题卡片（4个）
- ✅ 六大Agent功能展示卡片
- ✅ 三步工作流程展示
- ✅ 响应式页脚

### 功能演示页 (features.html)
- ✅ 文档分析功能展示（带交互演示）
- ✅ 数据表格处理展示（图表+分析）
- ✅ PPT生成功能展示（幻灯片预览）
- ✅ 深度研究功能展示（工作流+结果）
- ✅ CTA行动召唤区域

### 关于页 (about.html)
- ✅ 产品愿景介绍（含数据统计）
- ✅ 六大核心优势展示
- ✅ 五种用户场景切换展示（知识工作者/企业管理者/产品经理/学生研究者/内容创作者）
- ✅ 技术架构展示
- ✅ 联系方式

### 交互功能
- ✅ 文件拖拽上传
- ✅ 示例问题点击填充
- ✅ 移动端侧边菜单
- ✅ Toast 消息提示
- ✅ 滚动动画效果
- ✅ 键盘快捷键（Ctrl+K 聚焦输入框）

## 📱 响应式适配

- **桌面端** (> 1024px): 完整布局
- **平板** (768px - 1024px): 调整网格
- **移动端** (< 768px): 单列布局 + 汉堡菜单
- **小屏手机** (< 480px): 紧凑布局

## 🎯 技术实现

- **纯前端实现**: HTML5 + CSS3 + JavaScript
- **深色主题**: #1a1a2e 主背景 + #4f46e5 强调色
- **现代CSS**: CSS 变量、Flexbox、Grid、动画
- **零依赖**: 无外部 JS 库，纯原生实现
- **性能优化**: 懒加载、Intersection Observer

## 📋 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🛠️ 本地预览

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

## ✏️ 自定义修改

### 修改品牌名称
编辑所有 HTML 文件中的：
```html
<span>KimiAgent+</span>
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

### 添加 Google Analytics
在 HTML 文件的 `</head>` 前添加：
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 📞 支持

如有任何问题，请通过以下方式联系：
- GitHub Issues: 提交 Issue
- Email: support@kimiagent.plus

---

**Made with ❤️ by KimiAgent+ Team**
