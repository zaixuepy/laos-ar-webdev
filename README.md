# 探索老挝 AR - 纯原生 HTML5 WebAR 网站

一个**极易维护、高性能、配置驱动**的老挝文旅 AR 网站。采用纯原生 HTML5 + Vanilla JavaScript + TailwindCSS CDN，无需编译打包，支持 MindAR WebAR 功能。

## ✨ 核心特性

✅ **配置驱动架构** - 所有内容（文字、图片、AR 配置）都在 `config.js` 中定义  
✅ **纯原生开发** - 无 React/Vue，直接编辑 HTML/JS，无编译过程  
✅ **高性能** - 轻量级代码，快速加载  
✅ **WebAR 集成** - MindAR + A-Frame，支持 AR 识别和 3D 模型展示  
✅ **响应式设计** - 完美适配桌面、平板、手机  
✅ **皇家金殿美学** - 老挝特色设计风格  
✅ **易于部署** - 直接上传到任何静态托管服务  

## 📁 项目结构

```
/
├── index.html              # 主页面（入口文件）
├── config.js               # 配置文件（所有可编辑内容）
├── script.js               # 核心逻辑（从 config.js 读取配置）
├── style.css               # 自定义样式（皇家金殿美学）
├── README.md               # 本文件
├── .gitignore              # Git 忽略文件
│
└── assets/                 # 资源文件夹
    ├── images/             # 图片资源
    │   ├── hero-bg.jpg     # Hero 背景图
    │   ├── logo.png        # Logo
    │   ├── favicon.png     # 网站图标
    │   ├── luang-prabang.jpg
    │   ├── vang-vieng.jpg
    │   └── si-phan-don.jpg
    │
    ├── models/             # 3D 模型（.glb 格式）
    │   ├── temple.glb      # 寺庙模型
    │   ├── mountain.glb    # 山峰模型
    │   └── island.glb      # 岛屿模型
    │
    ├── css/                # 样式文件
    │   └── fonts.css       # 字体定义
    │
    ├── js/                 # 额外 JavaScript（可选）
    │
    ├── targets.mind        # MindAR 识别文件
    │
    └── fonts/              # 本地化字体（可选）
        └── *.ttf           # 字体文件
```

## 🚀 快速开始

### 1. 本地测试

```bash
# 使用 Python 启动本地服务器
python3 -m http.server 8000

# 或使用 Node.js
npx http-server

# 访问 http://localhost:8000
```

### 2. 修改配置

编辑 `config.js` 文件，修改以下内容：

```javascript
const CONFIG = {
  site: {
    title: "您的网站标题",
    // ...
  },
  
  hero: {
    title: "标题文字",
    backgroundImage: "./assets/images/your-image.jpg",
    // ...
  },
  
  destinations: [
    {
      name: "目的地名称",
      image: "./assets/images/destination.jpg",
      arModel: "./assets/models/model.glb",
      // ...
    }
  ],
  
  contact: {
    email: "your-email@example.com",
    phone: "+856-20-xxx-xxxx",
    // ...
  }
};
```

### 3. 替换素材

- **图片**：将您的图片放在 `assets/images/` 目录，在 `config.js` 中更新路径
- **3D 模型**：将 `.glb` 模型放在 `assets/models/` 目录
- **AR 识别文件**：将 `.mind` 文件放在 `assets/` 目录

### 4. 部署

#### 腾讯云 COS

```bash
# 上传整个项目文件夹到 COS
# 在 COS 控制台设置默认首页为 index.html
```

#### GitHub Pages

```bash
# 推送到 GitHub
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main

# 在 Settings > Pages 中启用 GitHub Pages
# 选择 main 分支的根目录作为源
```

#### 腾讯云 Webify

```bash
# 连接 GitHub 仓库
# 设置构建命令为空（纯静态）
# 设置输出目录为 ./
```

## 🎨 自定义设计

### 修改颜色

在 `config.js` 中修改 `design.colors`：

```javascript
design: {
  colors: {
    primary: "#C8A45C",    // 皇家金
    secondary: "#8B2D2D",  // 寺庙红
    accent: "#FFF8E7",     // 古卷象牙白
    dark: "#2D2D2D",
    light: "#F5F5F5"
  }
}
```

### 修改字体

在 `config.js` 中修改 `design.fonts`：

```javascript
fonts: {
  heading: "'Playfair Display', serif",
  body: "'Noto Sans SC', sans-serif",
  mono: "'DM Sans', monospace"
}
```

## 🔍 AR 功能配置

### 启用/禁用 AR

在 `config.js` 中：

```javascript
ar: {
  enabled: true,  // 改为 false 禁用 AR
  // ...
}
```

### 配置 AR 模型

```javascript
destinations: [
  {
    name: "琅勃拉邦",
    arModel: "./assets/models/temple.glb",
    arScale: "1 1 1",           // 缩放 (x y z)
    arPosition: "0 0 0",        // 位置 (x y z)
    // ...
  }
]
```

### 生成 MindAR 识别文件

1. 访问 [MindAR Creator](https://creator.mindars.com/)
2. 上传您的识别图片
3. 生成 `.mind` 文件
4. 将文件放在 `assets/targets.mind`

## 📱 响应式设计

网站已针对以下设备进行优化：

- 📱 手机 (320px - 768px)
- 📱 平板 (768px - 1024px)
- 💻 桌面 (1024px+)

## ♿ 无障碍访问

- ✓ 语义化 HTML
- ✓ ARIA 标签
- ✓ 键盘导航支持
- ✓ 高对比度颜色

## 🔐 安全性

- ✓ 无外部依赖（除 CDN）
- ✓ 无数据库连接
- ✓ 无服务器端代码
- ✓ 纯静态文件

## 📊 性能优化

- ✓ 轻量级 CSS（Tailwind CDN）
- ✓ 原生 JavaScript（无框架开销）
- ✓ 图片优化建议
- ✓ 资源懒加载

## 🐛 调试

启用调试模式：

```javascript
features: {
  debugMode: true  // 在浏览器控制台查看日志
}
```

## 📚 常见问题

### Q: 如何添加新的目的地？

A: 在 `config.js` 的 `destinations` 数组中添加新对象：

```javascript
destinations: [
  // ...
  {
    id: 4,
    name: "新目的地",
    nameEn: "New Destination",
    description: "描述...",
    image: "./assets/images/new-dest.jpg",
    arModel: "./assets/models/new-model.glb",
    arScale: "1 1 1",
    arPosition: "0 0 0",
    highlights: ["特色1", "特色2"]
  }
]
```

### Q: 如何修改导航菜单？

A: 在 `config.js` 的 `navigation` 数组中修改：

```javascript
navigation: [
  { label: "首页", href: "#home" },
  { label: "新菜单", href: "#new-section" },
  // ...
]
```

### Q: 如何关闭 AR 功能？

A: 在 `config.js` 中：

```javascript
ar: {
  enabled: false,
  // ...
}
```

### Q: 支持哪些浏览器？

A: 
- ✓ Chrome 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Edge 90+

### Q: 如何本地化字体？

A: 
1. 下载字体文件到 `assets/fonts/`
2. 在 `assets/css/fonts.css` 中定义 `@font-face`
3. 更新 `config.js` 中的字体路径

## 📝 许可证

MIT License - 自由使用和修改

## 🤝 支持

如有问题，请：
1. 检查 `config.js` 配置
2. 查看浏览器控制台错误信息
3. 启用调试模式 (`debugMode: true`)
4. 联系技术支持

## 🎯 下一步

- [ ] 添加更多目的地
- [ ] 创建 3D 模型
- [ ] 生成 MindAR 识别文件
- [ ] 部署到生产环境
- [ ] 添加分析追踪
- [ ] 集成预订系统

---

**版本**: 1.0.0  
**最后更新**: 2026-02-07  
**维护者**: 探索老挝 AR 团队
