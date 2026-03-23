/**
 * KimiAgent+ 网站交互脚本
 */

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initInputBox();
    initFileUpload();
    initExampleCards();
    initUsecaseTabs();
    initMobileMenu();
    initScrollAnimations();
});

// ===== 导航栏 =====
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 滚动时添加背景
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(26, 26, 46, 0.95)';
        } else {
            navbar.style.background = 'rgba(26, 26, 46, 0.8)';
        }
        
        lastScroll = currentScroll;
    });

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== 输入框交互 =====
function initInputBox() {
    const mainInput = document.getElementById('mainInput');
    const sendBtn = document.getElementById('sendBtn');
    const inputBox = document.getElementById('inputBox');

    if (!mainInput || !sendBtn) return;

    // 输入框焦点效果
    mainInput.addEventListener('focus', function() {
        inputBox.classList.add('focused');
    });

    mainInput.addEventListener('blur', function() {
        inputBox.classList.remove('focused');
    });

    // 发送按钮点击
    sendBtn.addEventListener('click', function() {
        const message = mainInput.value.trim();
        if (message) {
            handleSendMessage(message);
        }
    });

    // 回车发送
    mainInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const message = mainInput.value.trim();
            if (message) {
                handleSendMessage(message);
            }
        }
    });
}

function handleSendMessage(message) {
    const mainInput = document.getElementById('mainInput');
    
    // 显示模拟回复
    showToast(`正在处理: "${message.substring(0, 30)}${message.length > 30 ? '...' : ''}"`);
    
    // 清空输入框
    mainInput.value = '';
    
    // 模拟延迟后显示结果
    setTimeout(() => {
        showToast('AI正在分析您的问题，请稍候...', 'info');
    }, 500);
}

// ===== 文件上传 =====
function initFileUpload() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileList = document.getElementById('fileList');

    if (!dropZone || !fileInput) return;

    // 点击上传
    dropZone.addEventListener('click', function() {
        fileInput.click();
    });

    if (uploadBtn) {
        uploadBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            fileInput.click();
        });
    }

    // 文件选择
    fileInput.addEventListener('change', function(e) {
        handleFiles(e.target.files);
    });

    // 拖拽事件
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, function() {
            dropZone.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, function() {
            dropZone.classList.remove('drag-over');
        }, false);
    });

    dropZone.addEventListener('drop', function(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }, false);
}

function handleFiles(files) {
    const fileList = document.getElementById('fileList');
    if (!fileList || files.length === 0) return;

    Array.from(files).forEach(file => {
        const fileItem = createFileItem(file);
        fileList.appendChild(fileItem);
        
        // 模拟文件解析
        setTimeout(() => {
            showToast(`文件 "${file.name}" 解析完成，可以开始对话了！`, 'success');
        }, 1500);
    });

    // 显示文件列表区域
    fileList.style.display = 'flex';
}

function createFileItem(file) {
    const div = document.createElement('div');
    div.className = 'file-item';
    
    const fileIcon = getFileIcon(file.name);
    const fileSize = formatFileSize(file.size);
    
    div.innerHTML = `
        <div class="file-icon">${fileIcon}</div>
        <div class="file-info">
            <div class="file-name">${file.name}</div>
            <div class="file-size">${fileSize}</div>
        </div>
        <button class="file-remove" title="移除文件">×</button>
    `;
    
    // 移除文件
    div.querySelector('.file-remove').addEventListener('click', function() {
        div.remove();
        const fileList = document.getElementById('fileList');
        if (fileList.children.length === 0) {
            fileList.style.display = 'none';
        }
    });
    
    return div;
}

function getFileIcon(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const iconMap = {
        'pdf': '📄',
        'doc': '📝',
        'docx': '📝',
        'xls': '📊',
        'xlsx': '📊',
        'ppt': '📊',
        'pptx': '📊',
        'jpg': '🖼️',
        'jpeg': '🖼️',
        'png': '🖼️',
        'gif': '🖼️',
        'txt': '📃',
        'md': '📃',
        'json': '📋',
        'js': '💻',
        'py': '💻',
        'html': '💻',
        'css': '💻'
    };
    return iconMap[ext] || '📎';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ===== 示例卡片 =====
function initExampleCards() {
    const cards = document.querySelectorAll('.example-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            const mainInput = document.getElementById('mainInput');
            
            if (mainInput) {
                mainInput.value = question;
                mainInput.focus();
                
                // 添加点击动画
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
}

// ===== 使用场景标签切换 =====
function initUsecaseTabs() {
    const tabs = document.querySelectorAll('.usecase-tab');
    const panels = document.querySelectorAll('.usecase-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // 更新标签状态
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 更新面板显示
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === target) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// ===== 移动端菜单 =====
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    
    if (!menuBtn) return;
    
    let isOpen = false;
    
    menuBtn.addEventListener('click', function() {
        isOpen = !isOpen;
        
        if (isOpen) {
            // 创建移动端菜单
            const mobileMenu = document.createElement('div');
            mobileMenu.className = 'mobile-menu';
            mobileMenu.innerHTML = `
                <div class="mobile-menu-overlay"></div>
                <div class="mobile-menu-content">
                    <button class="mobile-menu-close">×</button>
                    <nav class="mobile-nav">
                        <a href="index.html">首页</a>
                        <a href="features.html">功能演示</a>
                        <a href="about.html">关于我们</a>
                    </nav>
                    <div class="mobile-actions">
                        <button class="btn btn-ghost btn-full">登录</button>
                        <button class="btn btn-primary btn-full">免费试用</button>
                    </div>
                </div>
            `;
            
            // 添加样式
            const style = document.createElement('style');
            style.textContent = `
                .mobile-menu {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 2000;
                }
                .mobile-menu-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.8);
                    animation: fadeIn 0.3s ease;
                }
                .mobile-menu-content {
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: 280px;
                    height: 100%;
                    background: var(--primary-bg);
                    padding: 24px;
                    animation: slideInRight 0.3s ease;
                }
                .mobile-menu-close {
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    background: none;
                    border: none;
                    color: var(--text-primary);
                    font-size: 2rem;
                    cursor: pointer;
                }
                .mobile-nav {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    margin-top: 60px;
                }
                .mobile-nav a {
                    color: var(--text-primary);
                    text-decoration: none;
                    font-size: 1.1rem;
                    padding: 12px 0;
                    border-bottom: 1px solid var(--border-color);
                }
                .mobile-actions {
                    margin-top: 40px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .btn-full {
                    width: 100%;
                }
                @keyframes slideInRight {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(mobileMenu);
            document.body.style.overflow = 'hidden';
            
            // 关闭菜单
            mobileMenu.querySelector('.mobile-menu-close').addEventListener('click', closeMenu);
            mobileMenu.querySelector('.mobile-menu-overlay').addEventListener('click', closeMenu);
            
            function closeMenu() {
                mobileMenu.remove();
                style.remove();
                document.body.style.overflow = '';
                isOpen = false;
            }
        }
    });
}

// ===== 滚动动画 =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // 观察所有功能卡片
    document.querySelectorAll('.feature-card, .advantage-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ===== Toast 提示 =====
function showToast(message, type = 'info') {
    // 移除已有的toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // 添加样式
    const colors = {
        info: '#4f46e5',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444'
    };
    
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${colors[type] || colors.info};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 500;
        z-index: 3000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        animation: slideDown 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // 自动移除
    setTimeout(() => {
        toast.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 添加toast动画样式
const toastStyle = document.createElement('style');
toastStyle.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(toastStyle);

// ===== 演示页面标签切换 =====
document.querySelectorAll('.demo-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const parent = this.closest('.demo-tabs');
        parent.querySelectorAll('.demo-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== PPT幻灯片切换 =====
let currentSlide = 0;
const slideBtns = document.querySelectorAll('.slide-btn');

slideBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
        currentSlide = index;
        updateSlides();
    });
});

function updateSlides() {
    slideBtns.forEach((btn, index) => {
        btn.classList.toggle('active', index === currentSlide);
    });
}

// 自动轮播
if (slideBtns.length > 0) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slideBtns.length;
        updateSlides();
    }, 5000);
}

// ===== 按钮点击反馈 =====
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // 如果按钮没有特定功能，显示提示
        if (!this.closest('a') && !this.id && !this.classList.contains('demo-tab') && !this.classList.contains('usecase-tab')) {
            const text = this.textContent.trim();
            if (text === '免费试用' || text === '登录') {
                showToast(`即将推出：${text}功能`, 'info');
            } else if (text === '查看定价方案' || text === '预约产品演示') {
                showToast('敬请期待！', 'info');
            }
        }
    });
});

// ===== 键盘快捷键 =====
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K 聚焦输入框
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const mainInput = document.getElementById('mainInput');
        if (mainInput) {
            mainInput.focus();
        }
    }
    
    // ESC 关闭移动端菜单
    if (e.key === 'Escape') {
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu) {
            mobileMenu.querySelector('.mobile-menu-close').click();
        }
    }
});

// ===== 性能优化：图片懒加载 =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== 控制台欢迎信息 =====
console.log('%c🚀 KimiAgent+', 'font-size: 24px; font-weight: bold; color: #4f46e5;');
console.log('%c让AI成为您的智能工作伙伴', 'font-size: 14px; color: #a0aec0;');
console.log('%c© 2026 KimiAgent+. All rights reserved.', 'font-size: 12px; color: #6b7280;');
