# 部署指南

## 快速开始

这是一个纯静态网站，无需构建或编译。直接上传文件即可。

### 本地测试

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx http-server

# 访问 http://localhost:8000
```

## 部署到腾讯云 COS

### 步骤 1：创建存储桶

1. 登录腾讯云控制台
2. 进入 COS（对象存储）
3. 创建新存储桶

### 步骤 2：上传文件

```bash
# 使用腾讯云 CLI
coscmd upload -r ./ /

# 或通过网页控制台上传
```

### 步骤 3：配置静态网站

1. 进入存储桶设置
2. 找到"静态网站"选项
3. 启用静态网站功能
4. 设置索引文档为 `index.html`
5. 设置错误文档为 `index.html`（用于 SPA 路由）

### 步骤 4：配置 CDN（可选）

1. 启用 CDN 加速
2. 配置缓存规则
3. 添加自定义域名

## 部署到 GitHub Pages

### 步骤 1：初始化 Git

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 步骤 2：启用 GitHub Pages

1. 进入仓库 Settings
2. 找到 Pages 选项
3. 选择 "Deploy from a branch"
4. 选择 main 分支和 / (root) 目录
5. 点击 Save

### 步骤 3：等待部署

GitHub 会自动部署，几分钟后访问 `https://YOUR_USERNAME.github.io/YOUR_REPO`

## 部署到腾讯云 Webify

### 步骤 1：连接 GitHub

1. 登录腾讯云 Webify
2. 点击"新建应用"
3. 选择 GitHub 作为代码源
4. 授权并选择仓库

### 步骤 2：配置构建

- **构建命令**：留空（或 `echo "No build needed"`）
- **输出目录**：`./` 或 `.`
- **环境变量**：无需设置

### 步骤 3：部署

点击"部署"按钮，Webify 会自动部署

## 部署到其他平台

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy
```

### 阿里云 OSS

参考阿里云文档上传文件到 OSS，配置静态网站托管

## 常见问题

### Q: 部署后页面显示空白？
A: 
- 检查浏览器控制台错误
- 确保 index.html 在根目录
- 检查资源路径是否正确

### Q: 如何更新网站？
A: 修改文件后重新上传或推送到 GitHub

### Q: 如何添加自定义域名？
A: 在托管平台的域名设置中绑定自定义域名

### Q: 支持 HTTPS 吗？
A: 大多数平台都支持免费 HTTPS

## 性能优化

1. **启用 Gzip 压缩**
2. **配置缓存策略**
3. **使用 CDN**
4. **优化图片大小**
5. **压缩 CSS/JS**

## 监控和分析

- 在 `config.js` 中启用分析
- 使用平台提供的分析工具
- 监控访问量和性能指标

## 故障排除

### 资源 404 错误
- 检查文件路径
- 确保相对路径正确
- 检查文件是否上传

### 页面加载缓慢
- 优化图片大小
- 启用 CDN
- 检查网络连接

### AR 功能不工作
- 检查浏览器支持
- 确保摄像头权限
- 查看浏览器控制台错误

## 支持

如有问题，请：
1. 检查部署文档
2. 查看浏览器控制台错误
3. 联系技术支持
