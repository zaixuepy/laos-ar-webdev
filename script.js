/**
 * 老挝 AR 文旅网站 - 核心逻辑
 * 从 config.js 读取配置，动态渲染页面
 * 支持 MindAR WebAR 功能
 */

// ============ 初始化 ============
document.addEventListener('DOMContentLoaded', () => {
  console.log('页面加载完成，初始化应用...');
  
  // 初始化页面
  initializeHero();
  initializeNavigation();
  initializeServices();
  initializeDestinations();
  initializeAbout();
  initializeContact();
  initializeFooter();
  initializeAR();
  initializeEventListeners();
  
  console.log('应用初始化完成！');
});

// ============ Hero 区域初始化 ============
function initializeHero() {
  const hero = CONFIG.hero;
  
  document.getElementById('hero-title').textContent = hero.title;
  document.getElementById('hero-subtitle').textContent = hero.subtitle;
  document.getElementById('hero-description').textContent = hero.description;
  document.getElementById('hero-image').src = hero.backgroundImage;
  
  const ctaButton = document.getElementById('cta-button');
  ctaButton.textContent = hero.ctaButtonText;
  ctaButton.addEventListener('click', () => {
    window.location.href = hero.ctaButtonLink;
  });
}

// ============ 导航菜单初始化 ============
function initializeNavigation() {
  const navMenu = document.getElementById('nav-menu');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const arButton = document.getElementById('ar-button');
  
  // 生成导航菜单项
  CONFIG.navigation.forEach(item => {
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.label;
    link.className = 'hover:text-[#C8A45C] transition-colors';
    navMenu.appendChild(link);
  });
  
  // 移动菜单按钮
  mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
  });
  
  // AR 按钮
  arButton.addEventListener('click', () => {
    openARModal();
  });
}

// ============ 服务功能初始化 ============
function initializeServices() {
  const servicesGrid = document.getElementById('services-grid');
  
  CONFIG.services.forEach(service => {
    const card = document.createElement('div');
    card.className = 'bg-[#F5E6D3] rounded-lg p-6 text-center hover:shadow-lg transition-shadow';
    card.innerHTML = `
      <div class="text-5xl mb-4">${service.icon}</div>
      <h3 class="text-xl font-bold text-[#8B2D2D] mb-2">${service.title}</h3>
      <p class="text-[#2D2D2D]">${service.description}</p>
    `;
    servicesGrid.appendChild(card);
  });
}

// ============ 目的地初始化 ============
function initializeDestinations() {
  const destinationsGrid = document.getElementById('destinations-grid');
  
  CONFIG.destinations.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer';
    card.innerHTML = `
      <img src="${dest.image}" alt="${dest.name}" class="w-full h-48 object-cover" />
      <div class="p-6">
        <h3 class="text-2xl font-bold text-[#8B2D2D] mb-2">${dest.name}</h3>
        <p class="text-sm text-[#C8A45C] mb-3">${dest.nameEn}</p>
        <p class="text-[#2D2D2D] mb-4">${dest.description}</p>
        <div class="flex flex-wrap gap-2">
          ${dest.highlights.map(h => `<span class="px-3 py-1 bg-[#FFF8E7] text-[#8B2D2D] rounded-full text-sm">${h}</span>`).join('')}
        </div>
      </div>
    `;
    
    // 点击卡片启动 AR
    card.addEventListener('click', () => {
      launchARExperience(dest);
    });
    
    destinationsGrid.appendChild(card);
  });
}

// ============ 关于我们初始化 ============
function initializeAbout() {
  const about = CONFIG.about;
  
  document.getElementById('about-description').textContent = about.description;
  document.getElementById('about-mission').textContent = about.mission;
  document.getElementById('about-vision').textContent = about.vision;
  
  const valuesContainer = document.getElementById('about-values');
  about.values.forEach(value => {
    const item = document.createElement('div');
    item.className = 'flex items-center gap-3 p-3 bg-[#F5E6D3] rounded-lg';
    item.innerHTML = `
      <span class="text-2xl">✨</span>
      <span class="text-lg font-semibold text-[#8B2D2D]">${value}</span>
    `;
    valuesContainer.appendChild(item);
  });
}

// ============ 联系我们初始化 ============
function initializeContact() {
  const contact = CONFIG.contact;
  
  document.getElementById('contact-email').innerHTML = `<a href="mailto:${contact.email}" class="text-[#C8A45C] hover:underline">${contact.email}</a>`;
  document.getElementById('contact-phone').innerHTML = `<a href="tel:${contact.phone}" class="text-[#C8A45C] hover:underline">${contact.phone}</a>`;
  document.getElementById('contact-address').textContent = contact.address;
  
  // 社交媒体链接
  const socialLinks = document.getElementById('social-links');
  contact.social.forEach(social => {
    const link = document.createElement('a');
    link.href = social.link;
    link.className = 'w-10 h-10 bg-[#C8A45C] text-white rounded-full flex items-center justify-center hover:bg-[#B89548] transition-colors';
    link.textContent = social.icon;
    link.title = social.platform;
    socialLinks.appendChild(link);
  });
  
  // 联系表单提交
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('感谢您的消息！我们会尽快回复您。');
    contactForm.reset();
  });
}

// ============ 页脚初始化 ============
function initializeFooter() {
  const footer = CONFIG.footer;
  
  document.getElementById('footer-copyright').textContent = footer.copyright;
  document.getElementById('footer-email').textContent = CONFIG.contact.email;
  document.getElementById('footer-phone').textContent = CONFIG.contact.phone;
  
  const footerLinks = document.getElementById('footer-links');
  footer.links.forEach(link => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="${link.href}" class="text-gray-400 hover:text-[#C8A45C] transition-colors">${link.text}</a>`;
    footerLinks.appendChild(li);
  });
}

// ============ AR 功能初始化 ============
function initializeAR() {
  if (!CONFIG.ar.enabled) {
    console.log('AR 功能已禁用');
    document.getElementById('ar-button').style.display = 'none';
    return;
  }
  
  // AR 启动按钮
  document.getElementById('ar-launch-button').addEventListener('click', () => {
    openARModal();
  });
  
  // AR 模态框关闭按钮
  document.getElementById('close-ar-modal').addEventListener('click', () => {
    closeARModal();
  });
  
  // AR 场景关闭按钮
  document.getElementById('close-ar-scene').addEventListener('click', () => {
    closeARScene();
  });
  
  // 生成 AR 目的地列表
  const arDestList = document.getElementById('ar-destinations-list');
  CONFIG.destinations.forEach(dest => {
    const btn = document.createElement('button');
    btn.className = 'w-full px-4 py-2 bg-[#C8A45C] text-white rounded-lg hover:bg-[#B89548] transition-colors';
    btn.textContent = `🏛️ ${dest.name}`;
    btn.addEventListener('click', () => {
      closeARModal();
      launchARExperience(dest);
    });
    arDestList.appendChild(btn);
  });
}

// ============ 事件监听初始化 ============
function initializeEventListeners() {
  // 平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // 导航栏粘性效果
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-xl');
    } else {
      navbar.classList.remove('shadow-xl');
    }
  });
}

// ============ AR 模态框控制 ============
function openARModal() {
  // 检查浏览器支持
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert('您的浏览器不支持 WebAR。请使用最新版本的 Chrome、Firefox 或 Safari。');
    return;
  }
  
  document.getElementById('ar-modal').classList.remove('hidden');
}

function closeARModal() {
  document.getElementById('ar-modal').classList.add('hidden');
}

// ============ AR 体验启动 ============
function launchARExperience(destination) {
  console.log('启动 AR 体验:', destination.name);
  
  if (!CONFIG.ar.enabled) {
    alert('AR 功能暂未启用');
    return;
  }
  
  // 更新 AR 模型
  const arModel = document.getElementById('ar-model');
  arModel.setAttribute('src', destination.arModel);
  arModel.setAttribute('scale', destination.arScale);
  arModel.setAttribute('position', destination.arPosition);
  
  // 显示 AR 场景
  const arScene = document.getElementById('ar-scene');
  arScene.classList.remove('hidden');
  
  // 请求摄像头权限
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
    .then(stream => {
      console.log('摄像头已获取');
      // 显示成功提示
      showARNotification('摄像头已启动，请对准识别图片');
    })
    .catch(err => {
      console.error('摄像头获取失败:', err);
      alert('无法访问摄像头。请检查权限设置。');
      closeARScene();
    });
}

// ============ AR 场景关闭 ============
function closeARScene() {
  console.log('关闭 AR 场景');
  const arScene = document.getElementById('ar-scene');
  arScene.classList.add('hidden');
  
  // 停止摄像头
  const video = arScene.querySelector('video');
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
  }
}

// ============ AR 通知 ============
function showARNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-[#C8A45C] text-white px-6 py-3 rounded-lg shadow-lg z-50';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// ============ 工具函数 ============

/**
 * 从配置读取颜色
 */
function getColor(colorKey) {
  return CONFIG.design.colors[colorKey] || '#C8A45C';
}

/**
 * 从配置读取字体
 */
function getFont(fontKey) {
  return CONFIG.design.fonts[fontKey] || 'sans-serif';
}

/**
 * 检查功能是否启用
 */
function isFeatureEnabled(featureName) {
  return CONFIG.features[featureName] || false;
}

/**
 * 日志输出（调试模式）
 */
function debugLog(message, data = null) {
  if (CONFIG.features.debugMode) {
    console.log(`[DEBUG] ${message}`, data || '');
  }
}

// ============ 导出（如果需要模块化） ============
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeHero,
    initializeNavigation,
    initializeServices,
    initializeDestinations,
    initializeAbout,
    initializeContact,
    initializeFooter,
    initializeAR,
    launchARExperience,
    closeARScene,
    showARNotification
  };
}
