# MindAR 识别文件设置指南

## 什么是 MindAR？

MindAR 是一个开源的网页 AR 库，可以识别图片并在其上方叠加 3D 模型。

## 如何生成 .mind 识别文件？

### 方法 1：使用 MindAR Creator（推荐）

1. 访问 [MindAR Creator](https://creator.mindars.com/)
2. 上传您的识别图片（建议 512x512 像素，JPG/PNG 格式）
3. 系统会自动生成 `.mind` 文件
4. 下载文件并放在 `assets/targets.mind`

### 方法 2：使用命令行工具

```bash
# 安装 MindAR CLI
npm install -g mindar-cli

# 生成识别文件
mindar-cli -i input-image.jpg -o targets.mind
```

## 识别图片要求

✅ **最佳实践**：
- 分辨率：512x512 - 1024x1024 像素
- 格式：JPG 或 PNG
- 特征丰富：有足够的纹理和细节
- 对比度高：避免单色或低对比度
- 无文字：避免过多文字

❌ **避免**：
- 纯色背景
- 高度重复的图案
- 模糊或低分辨率
- 过度处理的图片

## 识别图片示例

### 好的识别图片
- 古建筑照片（有纹理和细节）
- 自然风景（山峰、树木等）
- 文物照片（有复杂的表面）
- 地图或标志（有特征点）

### 不好的识别图片
- 纯蓝天空
- 白色墙壁
- 简单的几何图形
- 重复的网格图案

## 配置 config.js

在 `config.js` 中配置 MindAR 参数：

```javascript
ar: {
  enabled: true,
  library: "mindar",
  arFramework: "aframe",
  
  mindAR: {
    targetIndex: 0,           // 识别目标索引（从 0 开始）
    targetFile: "./assets/targets.mind",  // 识别文件路径
    maxTrack: 1,              // 最多同时跟踪 1 个目标
    warmupCount: 1            // 预热帧数
  }
}
```

## 多个识别目标

如果需要多个识别图片：

1. 在 MindAR Creator 中上传多张图片
2. 生成包含多个目标的 `.mind` 文件
3. 在 HTML 中添加多个 `<a-entity mindar-image-target>`
4. 在 `config.js` 中配置对应的 `targetIndex`

示例（HTML）：
```html
<a-entity mindar-image-target="targetIndex: 0">
  <a-gltf-model src="./assets/models/temple.glb" scale="1 1 1"></a-gltf-model>
</a-entity>

<a-entity mindar-image-target="targetIndex: 1">
  <a-gltf-model src="./assets/models/mountain.glb" scale="1 1 1"></a-gltf-model>
</a-entity>
```

## 测试识别

1. 打开网站
2. 点击"开启 AR"按钮
3. 允许摄像头权限
4. 将摄像头对准识别图片
5. 如果识别成功，应该看到 3D 模型

## 常见问题

### Q: 识别不成功？
A: 
- 检查识别图片是否清晰
- 确保光线充足
- 尝试不同的角度
- 检查浏览器控制台的错误信息

### Q: 识别很慢？
A:
- 减小识别图片尺寸
- 检查网络连接
- 清除浏览器缓存
- 尝试不同的浏览器

### Q: 支持多个识别目标吗？
A: 是的，可以在一个 `.mind` 文件中包含多个识别目标

### Q: 可以识别二维码吗？
A: MindAR 主要用于识别自然特征，不推荐用于二维码识别

## 性能优化

- 使用较小的 `.mind` 文件（< 1MB）
- 限制同时跟踪的目标数量
- 在移动设备上降低分辨率
- 使用硬件加速

## 参考资源

- [MindAR 官方文档](https://docs.mindars.com/)
- [A-Frame 文档](https://aframe.io/docs/)
- [WebAR 最佳实践](https://www.w3.org/TR/webxr/)

## 下一步

1. ✅ 准备识别图片
2. ✅ 生成 `.mind` 文件
3. ✅ 放在 `assets/targets.mind`
4. ✅ 配置 `config.js`
5. ✅ 测试 AR 功能
6. ✅ 部署到生产环境

---

**提示**：如果您没有识别图片，可以使用老挝古建筑、风景照片或文物图片作为识别目标。
