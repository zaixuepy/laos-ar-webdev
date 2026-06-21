/**
 * 老挝 AR 文旅网站 - 配置文件
 * 所有可编辑内容都在这里定义：文字、图片、AR 配置等
 * 修改此文件后，主页会自动读取并渲染
 */

const CONFIG = {
  // ============ 网站基本信息 ============
  site: {
    title: "探索老挝 AR",
    subtitle: "Explore Laos AR",
    description: "沉浸式老挝文旅体验，AR 增强现实技术让古迹复活",
    favicon: "./assets/images/favicon.png"
  },

  // ============ Hero 英雄区域 ============
  hero: {
    title: "探索老挝",
    subtitle: "Explore Laos AR",
    description: "沉浸式体验老挝文化遗产，通过 AR 增强现实技术让古迹复活",
    backgroundImage: "./assets/images/hero-bg.jpg",
    ctaButtonText: "开始探索",
    ctaButtonLink: "#destinations"
  },

  // ============ 导航菜单 ============
  navigation: [
    { label: "首页", href: "#home" },
    { label: "目的地", href: "#destinations" },
    { label: "AR 体验", href: "#ar-experience" },
    { label: "关于我们", href: "#about" },
    { label: "联系我们", href: "#contact" }
  ],

  // ============ 热门目的地 ============
  destinations: [
    {
      id: 1,
      name: "琅勃拉邦",
      nameEn: "Luang Prabang",
      description: "老挝的文化心脏，拥有超过 30 座寺庙和保存完好的法国殖民建筑",
      image: "./assets/images/luang-prabang.jpg",
      arModel: "./assets/models/temple.glb",
      arScale: "1 1 1",
      arPosition: "0 0 0",
      highlights: ["古城遗产", "湄公河日落", "夜市集市"]
    },
    {
      id: 2,
      name: "万荣",
      nameEn: "Vang Vieng",
      description: "以石灰岩山峰和冒险活动著称，是户外爱好者的天堂",
      image: "./assets/images/vang-vieng.jpg",
      arModel: "./assets/models/mountain.glb",
      arScale: "1.2 1.2 1.2",
      arPosition: "0 -0.5 0",
      highlights: ["漂流", "攀岩", "洞穴探险"]
    },
    {
      id: 3,
      name: "四千岛",
      nameEn: "Si Phan Don",
      description: "湄公河上的岛屿群，以瀑布、宁静的村庄和水上活动闻名",
      image: "./assets/images/si-phan-don.jpg",
      arModel: "./assets/models/island.glb",
      arScale: "0.8 0.8 0.8",
      arPosition: "0 0.2 0",
      highlights: ["瀑布", "岛屿跳跃", "渔村体验"]
    }
  ],

  // ============ AR 体验配置 ============
  ar: {
    enabled: true,
    library: "mindar", // 使用 MindAR
    arFramework: "aframe", // 使用 A-Frame
    
    // MindAR 配置
    mindAR: {
      targetIndex: 0, // 识别目标索引
      targetFile: "./assets/targets.mind", // MindAR 识别文件
      maxTrack: 1, // 最多同时跟踪 1 个目标
      warmupCount: 1 // 预热帧数
    },

    // AR 模型配置
    models: [
      {
        id: "temple-model",
        src: "./assets/models/temple.glb",
        scale: "1 1 1",
        position: "0 0 0",
        rotation: "0 0 0",
        animation: true
      },
      {
        id: "mountain-model",
        src: "./assets/models/mountain.glb",
        scale: "1.2 1.2 1.2",
        position: "0 -0.5 0",
        rotation: "0 0 0",
        animation: true
      }
    ],

    // UI 配置
    ui: {
      scannerIndicatorColor: "#C8A45C", // 扫描框颜色（皇家金）
      successMessageText: "识别成功！",
      instructionText: "请对准识别图片",
      showDebug: false // 是否显示调试信息
    }
  },

  // ============ 服务功能 ============
  services: [
    {
      id: 1,
      icon: "🏛️",
      title: "景区门票",
      description: "在线预订景区门票，享受优惠价格"
    },
    {
      id: 2,
      icon: "🍜",
      title: "美食推荐",
      description: "发现老挝特色美食和餐厅"
    },
    {
      id: 3,
      icon: "🎭",
      title: "文化体验",
      description: "参加传统文化活动和工坊"
    },
    {
      id: 4,
      icon: "🏨",
      title: "住宿预订",
      description: "预订精选酒店和民宿"
    }
  ],

  // ============ 关于我们 ============
  about: {
    title: "关于探索老挝 AR",
    description: "我们致力于通过增强现实技术，为游客提供沉浸式的老挝文化体验。我们的使命是让每个人都能通过 AR 眼镜或手机，亲临其境地探索老挝的古迹和自然风景。",
    mission: "用 AR 技术让老挝文化复活",
    vision: "成为东南亚文旅 AR 的领先平台",
    values: ["创新", "包容", "可持续", "用户至上"]
  },

  // ============ 联系信息 ============
  contact: {
    email: "info@laos-ar.com",
    phone: "+856-20-555-0123",
    address: "琅勃拉邦，老挝",
    wechat: "laos-ar-tourism",
    weibo: "@laos-ar-tourism",
    
    // 社交媒体
    social: [
      { platform: "WeChat", icon: "💬", link: "#" },
      { platform: "Weibo", icon: "🐦", link: "#" },
      { platform: "Instagram", icon: "📷", link: "#" },
      { platform: "Facebook", icon: "f", link: "#" }
    ]
  },

  // ============ 页脚信息 ============
  footer: {
    copyright: "© 2026 探索老挝 AR. 保留所有权利。",
    links: [
      { text: "隐私政策", href: "#" },
      { text: "服务条款", href: "#" },
      { text: "联系我们", href: "#contact" },
      { text: "投资者关系", href: "#" }
    ]
  },

  // ============ 设计令牌（皇家金殿美学） ============
  design: {
    colors: {
      primary: "#C8A45C", // 皇家金
      secondary: "#8B2D2D", // 寺庙红
      accent: "#FFF8E7", // 古卷象牙白
      dark: "#2D2D2D",
      light: "#F5F5F5"
    },
    fonts: {
      heading: "'Playfair Display', serif",
      body: "'Noto Sans SC', sans-serif",
      mono: "'DM Sans', monospace"
    }
  },

  // ============ 功能开关 ============
  features: {
    arEnabled: true, // 是否启用 AR 功能
    bookingEnabled: true, // 是否启用预订功能
    analyticsEnabled: false, // 是否启用分析（可选）
    debugMode: false // 调试模式
  }
};

// 导出配置（用于模块化）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
