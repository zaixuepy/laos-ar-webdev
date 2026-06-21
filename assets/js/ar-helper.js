/**
 * WebAR 辅助脚本
 * 处理 MindAR + A-Frame 的初始化和事件
 */

class ARHelper {
  constructor(config) {
    this.config = config;
    this.arScene = null;
    this.arModel = null;
    this.isARActive = false;
    this.currentModel = null;
    
    this.init();
  }

  /**
   * 初始化 AR 环境
   */
  init() {
    console.log('[AR] 初始化 AR 环境...');
    
    this.arScene = document.querySelector('a-scene');
    this.arModel = document.getElementById('ar-model');
    
    if (!this.arScene) {
      console.error('[AR] A-Frame 场景未找到');
      return;
    }
    
    // 监听 AR 事件
    this.setupEventListeners();
  }

  /**
   * 设置事件监听
   */
  setupEventListeners() {
    // MindAR 识别成功事件
    this.arScene.addEventListener('targetFound', (event) => {
      console.log('[AR] 识别成功！', event);
      this.onTargetFound();
    });
    
    // MindAR 识别丢失事件
    this.arScene.addEventListener('targetLost', (event) => {
      console.log('[AR] 识别丢失', event);
      this.onTargetLost();
    });
    
    // A-Frame 模型加载完成
    if (this.arModel) {
      this.arModel.addEventListener('model-loaded', () => {
        console.log('[AR] 模型加载完成');
        this.onModelLoaded();
      });
    }
  }

  /**
   * 识别成功回调
   */
  onTargetFound() {
    console.log('[AR] 目标识别成功！');
    
    // 显示成功提示
    this.showNotification('识别成功！');
    
    // 播放动画
    if (this.arModel) {
      this.arModel.setAttribute('animation', 'property: scale; to: 1.1 1.1 1.1; dur: 300; loop: false');
    }
    
    this.isARActive = true;
  }

  /**
   * 识别丢失回调
   */
  onTargetLost() {
    console.log('[AR] 目标识别丢失');
    this.isARActive = false;
  }

  /**
   * 模型加载完成回调
   */
  onModelLoaded() {
    console.log('[AR] 模型已加载');
    
    // 应用初始动画
    if (this.arModel && this.config.ar.ui.showDebug) {
      console.log('[AR] 模型信息:', {
        src: this.arModel.getAttribute('src'),
        scale: this.arModel.getAttribute('scale'),
        position: this.arModel.getAttribute('position')
      });
    }
  }

  /**
   * 加载 AR 模型
   */
  loadModel(modelPath, scale = '1 1 1', position = '0 0 0') {
    console.log('[AR] 加载模型:', modelPath);
    
    if (!this.arModel) {
      console.error('[AR] AR 模型元素未找到');
      return;
    }
    
    this.arModel.setAttribute('src', modelPath);
    this.arModel.setAttribute('scale', scale);
    this.arModel.setAttribute('position', position);
    
    this.currentModel = { path: modelPath, scale, position };
  }

  /**
   * 旋转模型
   */
  rotateModel(x, y, z) {
    if (!this.arModel) return;
    this.arModel.setAttribute('rotation', `${x} ${y} ${z}`);
  }

  /**
   * 缩放模型
   */
  scaleModel(x, y, z) {
    if (!this.arModel) return;
    this.arModel.setAttribute('scale', `${x} ${y} ${z}`);
  }

  /**
   * 移动模型
   */
  moveModel(x, y, z) {
    if (!this.arModel) return;
    this.arModel.setAttribute('position', `${x} ${y} ${z}`);
  }

  /**
   * 播放动画
   */
  playAnimation(property, to, duration = 1000) {
    if (!this.arModel) return;
    
    this.arModel.setAttribute('animation', `property: ${property}; to: ${to}; dur: ${duration}; loop: false`);
  }

  /**
   * 显示通知
   */
  showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-[#C8A45C] text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  /**
   * 检查 WebAR 支持
   */
  static checkSupport() {
    const hasWebGL = (() => {
      try {
        const canvas = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      } catch (e) {
        return false;
      }
    })();
    
    const hasCamera = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    
    return {
      webgl: hasWebGL,
      camera: hasCamera,
      supported: hasWebGL && hasCamera
    };
  }

  /**
   * 获取设备信息
   */
  static getDeviceInfo() {
    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      onLine: navigator.onLine,
      deviceMemory: navigator.deviceMemory,
      hardwareConcurrency: navigator.hardwareConcurrency
    };
  }

  /**
   * 调试信息
   */
  debug() {
    console.group('[AR Debug Info]');
    console.log('AR 配置:', this.config.ar);
    console.log('AR 场景:', this.arScene);
    console.log('AR 模型:', this.arModel);
    console.log('当前模型:', this.currentModel);
    console.log('AR 活跃:', this.isARActive);
    console.log('支持情况:', ARHelper.checkSupport());
    console.log('设备信息:', ARHelper.getDeviceInfo());
    console.groupEnd();
  }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ARHelper;
}
