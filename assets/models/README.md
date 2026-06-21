# 3D 模型资源

将以下 glTF/glB 模型放在此目录中：

- **temple.glb** - 寺庙 3D 模型
- **mountain.glb** - 山峰 3D 模型
- **island.glb** - 岛屿 3D 模型

## 模型格式

- **推荐格式**：.glb（二进制 glTF）
- **为什么**：文件小，加载快，支持动画和材质

## 模型获取

### 免费资源
- [Sketchfab](https://sketchfab.com/) - 3D 模型库
- [TurboSquid Free](https://www.turbosquid.com/Search/3D-Models/free) - 免费模型
- [CGTrader Free](https://www.cgtrader.com/free-3d-models) - 免费模型
- [Poly Haven](https://polyhaven.com/models) - 免费 3D 资源

### 模型转换
- [Babylon.js Sandbox](https://www.babylonjs-playground.com/) - 在线转换
- [Sketchfab](https://sketchfab.com/) - 直接下载 glB 格式

## 模型优化

1. **减少多边形数**：AR 需要轻量级模型
2. **压缩纹理**：使用 PNG 或 WebP
3. **移除不必要的材质**：简化模型
4. **测试加载时间**：确保 < 2 秒

## 模型配置

在 `config.js` 中配置模型参数：

```javascript
{
  arModel: "./assets/models/temple.glb",
  arScale: "1 1 1",          // 缩放
  arPosition: "0 0 0",       // 位置
  arRotation: "0 0 0"        // 旋转
}
```

## 测试模型

1. 使用 [Three.js Editor](https://threejs.org/editor/) 预览模型
2. 检查模型是否正确加载
3. 验证材质和动画
4. 测试在 AR 中的显示效果
