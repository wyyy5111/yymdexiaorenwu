// 心晴屿·脑机计划 - 主要交互脚本

// ===== 全局变量 =====
let currentPage = 'home';
let brainwaveAnimation = null;
let emotionClouds = [];
let calendarData = {};

// ===== 页面初始化 =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupBrainwaveVisualization();
    setupEmotionClouds();
    setupCalendar();
    setupFormInteractions();
    setupAnimations();
    showPage('home');
}

// ===== 导航系统 =====
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            showPage(targetPage);
            updateActiveNav(this);
        });
    });
}

function showPage(pageId) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('fade-in-up');
        currentPage = pageId;
        
        // 页面特定初始化
        switch(pageId) {
            case 'home':
                initHomePage();
                break;
            case 'login':
                initLoginPage();
                break;
            case 'classification':
                initClassificationPage();
                break;
            case 'functions':
                initFunctionsPage();
                break;
            case 'therapy':
                initTherapyPage();
                break;
            case 'healing':
                initHealingPage();
                break;
            case 'profile':
                initProfilePage();
                break;
        }
    }
}

function updateActiveNav(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// ===== 首页功能 =====
function initHomePage() {
    startBrainwaveAnimation();
    animateEmotionClouds();
    updateCalendarDisplay();
}

// ===== 脑电波可视化 =====
function setupBrainwaveVisualization() {
    const canvas = document.getElementById('brainwaveCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // 脑电波数据模拟
    const waveData = {
        alpha: { frequency: 10, amplitude: 30, color: '#64B5F6', phase: 0 },
        beta: { frequency: 20, amplitude: 20, color: '#FFD54F', phase: Math.PI / 3 },
        theta: { frequency: 6, amplitude: 25, color: '#F48FB1', phase: Math.PI / 2 }
    };
    
    function drawBrainwaves() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const centerY = canvas.height / 2;
        const time = Date.now() * 0.001;
        
        Object.values(waveData).forEach((wave, index) => {
            ctx.beginPath();
            ctx.strokeStyle = wave.color;
            ctx.lineWidth = 3;
            ctx.globalAlpha = 0.8;
            
            const offsetY = (index - 1) * 40;
            
            for (let x = 0; x < canvas.width; x += 2) {
                const frequency = wave.frequency * 0.01;
                const y = centerY + offsetY + 
                         Math.sin(x * frequency + time * 2 + wave.phase) * wave.amplitude;
                
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            
            ctx.stroke();
        });
        
        // 添加光束效果
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
        gradient.addColorStop(0, 'rgba(100, 181, 246, 0.1)');
        gradient.addColorStop(0.5, 'rgba(255, 213, 79, 0.2)');
        gradient.addColorStop(1, 'rgba(244, 143, 177, 0.1)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    function startBrainwaveAnimation() {
        if (brainwaveAnimation) {
            cancelAnimationFrame(brainwaveAnimation);
        }
        
        function animate() {
            drawBrainwaves();
            brainwaveAnimation = requestAnimationFrame(animate);
        }
        
        animate();
    }
    
    // 控制按钮事件
    setupBrainwaveControls();
    
    window.startBrainwaveAnimation = startBrainwaveAnimation;
}

function setupBrainwaveControls() {
    const telescopeBtn = document.querySelector('.telescope-btn');
    const musicBtn = document.querySelector('.music-btn');
    const shareBtn = document.querySelector('.share-btn');
    
    if (telescopeBtn) {
        telescopeBtn.addEventListener('click', function() {
            showBrainwaveDetails();
        });
    }
    
    if (musicBtn) {
        musicBtn.addEventListener('click', function() {
            generateIslandMusic();
        });
    }
    
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            shareIslandMoment();
        });
    }
}

function showBrainwaveDetails() {
    const modal = createModal('晴空详情', `
        <div class="brainwave-details">
            <h3>当前脑电波状态</h3>
            <div class="wave-analysis">
                <div class="wave-item">
                    <span class="wave-color" style="background: #64B5F6;"></span>
                    <span class="wave-name">α波 (平静光束)</span>
                    <span class="wave-value">75%</span>
                </div>
                <div class="wave-item">
                    <span class="wave-color" style="background: #FFD54F;"></span>
                    <span class="wave-name">β波 (专注光束)</span>
                    <span class="wave-value">60%</span>
                </div>
                <div class="wave-item">
                    <span class="wave-color" style="background: #F48FB1;"></span>
                    <span class="wave-name">θ波 (创意光束)</span>
                    <span class="wave-value">45%</span>
                </div>
            </div>
            <p class="analysis-text">您的岛屿天气：晴朗稳定 ☀️<br>
            专注力光束强度良好，建议保持当前状态。</p>
        </div>
    `);
    showModal(modal);
}

function generateIslandMusic() {
    const musicBtn = document.querySelector('.music-btn');
    musicBtn.innerHTML = '🎵🌊 生成中...';
    musicBtn.disabled = true;
    
    setTimeout(() => {
        musicBtn.innerHTML = '🎵🌊 播放岛屿乐章';
        musicBtn.disabled = false;
        
        // 模拟音乐播放
        showNotification('🎵 岛屿乐章已生成，正在播放治愈音乐...', 'success');
        
        // 添加音乐播放进度条
        const progressBar = document.createElement('div');
        progressBar.className = 'music-progress';
        progressBar.innerHTML = `
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%;"></div>
            </div>
            <span class="progress-text">岛屿乐章 - 00:00 / 03:30</span>
        `;
        
        const waveContainer = document.querySelector('.wave-container');
        waveContainer.appendChild(progressBar);
        
        // 模拟播放进度
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 1;
            const progressFill = progressBar.querySelector('.progress-fill');
            const progressText = progressBar.querySelector('.progress-text');
            
            progressFill.style.width = progress + '%';
            const currentTime = Math.floor(progress * 3.3);
            const minutes = Math.floor(currentTime / 60);
            const seconds = currentTime % 60;
            progressText.textContent = `岛屿乐章 - ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} / 03:30`;
            
            if (progress >= 100) {
                clearInterval(progressInterval);
                setTimeout(() => {
                    progressBar.remove();
                }, 2000);
            }
        }, 100);
        
    }, 2000);
}

function shareIslandMoment() {
    const shareText = "我在'心晴屿'捕捉到了平静光束，一起来感受～";
    
    if (navigator.share) {
        navigator.share({
            title: '心晴屿·脑机计划',
            text: shareText,
            url: window.location.href
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareText + ' ' + window.location.href).then(() => {
            showNotification('✈️ 分享链接已复制到剪贴板！', 'success');
        });
    }
}

// ===== 情绪云朵系统 =====
function setupEmotionClouds() {
    const cloudWords = document.querySelectorAll('.emotion-cloud');
    
    cloudWords.forEach(cloud => {
        cloud.addEventListener('click', function() {
            showEmotionDetails(this);
        });
        
        // 随机动画延迟
        const delay = Math.random() * 2;
        cloud.style.animationDelay = delay + 's';
    });
}

function animateEmotionClouds() {
    const clouds = document.querySelectorAll('.emotion-cloud');
    
    clouds.forEach((cloud, index) => {
        setTimeout(() => {
            cloud.classList.add('pulse-effect');
            setTimeout(() => {
                cloud.classList.remove('pulse-effect');
            }, 1000);
        }, index * 500);
    });
}

function showEmotionDetails(cloudElement) {
    const emotion = cloudElement.textContent;
    const emotionData = {
        '平静': { color: '#64B5F6', description: '当前情绪云朵特征：平静光束（α波）占比提升20%，岛屿氛围舒适～', icon: '☁️' },
        '愉悦': { color: '#FFD54F', description: '愉悦情绪云朵正在扩散，专注力光束稳定，建议保持当前活动', icon: '🌤️' },
        '专注': { color: '#81C784', description: '专注力云朵密度良好，β波活跃，适合进行深度工作', icon: '⛅' },
        '焦虑': { color: '#BA68C8', description: '检测到焦虑云朵，建议进行深呼吸练习，关注当下', icon: '🌧️' },
        '放松': { color: '#FFB74D', description: '放松状态云朵飘散，身心处于舒适状态', icon: '🌈' }
    };
    
    const data = emotionData[emotion] || emotionData['平静'];
    
    // 创建云朵气泡
    const bubble = document.createElement('div');
    bubble.className = 'emotion-bubble';
    bubble.innerHTML = `
        <div class="bubble-content">
            <div class="bubble-header">
                <span class="emotion-icon">${data.icon}</span>
                <span class="emotion-name">${emotion}</span>
            </div>
            <p class="emotion-description">${data.description}</p>
        </div>
    `;
    
    bubble.style.cssText = `
        position: absolute;
        background: rgba(255, 255, 255, 0.95);
        border: 2px solid ${data.color};
        border-radius: 20px;
        padding: 15px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        max-width: 300px;
        animation: fadeInUp 0.3s ease-out;
    `;
    
    // 定位气泡
    const rect = cloudElement.getBoundingClientRect();
    bubble.style.left = (rect.left + rect.width / 2 - 150) + 'px';
    bubble.style.top = (rect.bottom + 10) + 'px';
    
    document.body.appendChild(bubble);
    
    // 3秒后自动消失
    setTimeout(() => {
        bubble.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            bubble.remove();
        }, 300);
    }, 3000);
    
    // 点击其他地方关闭
    document.addEventListener('click', function closeBubble(e) {
        if (!bubble.contains(e.target) && e.target !== cloudElement) {
            bubble.remove();
            document.removeEventListener('click', closeBubble);
        }
    });
}

// ===== 日历系统 =====
function setupCalendar() {
    const currentDate = new Date();
    generateCalendar(currentDate.getFullYear(), currentDate.getMonth());
    
    // 导航按钮
    const prevBtn = document.querySelector('.prev-month');
    const nextBtn = document.querySelector('.next-month');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const currentMonth = getCurrentDisplayMonth();
            generateCalendar(currentMonth.year, currentMonth.month - 1);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const currentMonth = getCurrentDisplayMonth();
            generateCalendar(currentMonth.year, currentMonth.month + 1);
        });
    }
}

function generateCalendar(year, month) {
    const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', 
                       '7月', '8月', '9月', '10月', '11月', '12月'];
    
    // 处理月份边界
    if (month < 0) {
        month = 11;
        year--;
    } else if (month > 11) {
        month = 0;
        year++;
    }
    
    // 更新月份显示
    const monthHeader = document.querySelector('.current-month');
    if (monthHeader) {
        monthHeader.textContent = `${year}年${monthNames[month]}`;
    }
    
    // 生成日历网格
    const calendarGrid = document.querySelector('.calendar-grid');
    if (!calendarGrid) return;
    
    calendarGrid.innerHTML = '';
    
    // 添加星期标题
    const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
    weekDays.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-header-day';
        dayHeader.textContent = day;
        dayHeader.style.cssText = `
            text-align: center;
            font-weight: 600;
            color: var(--text-secondary);
            padding: 8px;
            font-size: 14px;
        `;
        calendarGrid.appendChild(dayHeader);
    });
    
    // 获取月份信息
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    // 生成日期
    const today = new Date();
    for (let i = 0; i < 42; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = currentDate.getDate();
        
        // 样式处理
        if (currentDate.getMonth() !== month) {
            dayElement.style.opacity = '0.3';
        }
        
        if (currentDate.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
        }
        
        // 随机添加情绪数据
        if (Math.random() > 0.7 && currentDate.getMonth() === month) {
            dayElement.classList.add('has-emotion');
        }
        
        // 点击事件
        dayElement.addEventListener('click', () => {
            showDayDetails(currentDate);
        });
        
        calendarGrid.appendChild(dayElement);
    }
}

function getCurrentDisplayMonth() {
    const monthText = document.querySelector('.current-month').textContent;
    const [yearStr, monthStr] = monthText.split('年');
    return {
        year: parseInt(yearStr),
        month: parseInt(monthStr.replace('月', '')) - 1
    };
}

function showDayDetails(date) {
    const dateStr = date.toLocaleDateString('zh-CN');
    const emotions = ['😊 愉悦', '😌 平静', '🤔 专注', '😴 放松'];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    
    const modal = createModal('当日岛屿日记', `
        <div class="day-details">
            <div class="weather-tag">
                <span class="weather-icon">☀️</span>
                <span>今日岛屿天气：晴朗（平静）</span>
            </div>
            <div class="emotion-record">
                <h4>情绪记录</h4>
                <p>${randomEmotion}</p>
            </div>
            <div class="diary-input">
                <h4>岛屿心情笔记</h4>
                <textarea placeholder="写下今日岛屿心情吧～" rows="4" style="
                    width: 100%;
                    padding: 12px;
                    border: 2px solid var(--border-light);
                    border-radius: 12px;
                    resize: vertical;
                    font-family: inherit;
                    line-height: 1.5;
                    background: url('data:image/svg+xml;utf8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"100\\" height=\\"20\\"><line x1=\\"0\\" y1=\\"20\\" x2=\\"100\\" y2=\\"20\\" stroke=\\"%23E5E7EB\\" stroke-width=\\"1\\"/></svg>') repeat-y;
                    background-size: 100% 20px;
                    padding-top: 20px;
                "></textarea>
            </div>
            <div class="diary-actions">
                <button class="btn btn-primary">保存日记 📝</button>
            </div>
        </div>
    `);
    
    showModal(modal);
}

function updateCalendarDisplay() {
    // 更新日历显示逻辑
    const calendarDays = document.querySelectorAll('.calendar-day');
    calendarDays.forEach(day => {
        if (Math.random() > 0.8) {
            day.classList.add('fade-in-up');
        }
    });
}

// ===== 表单交互 =====
function setupFormInteractions() {
    setupLoginForm();
    setupRegistrationForm();
    setupClassificationForm();
}

function setupLoginForm() {
    // 密码显示/隐藏
    const passwordToggle = document.querySelector('.password-toggle');
    if (passwordToggle) {
        passwordToggle.addEventListener('click', function() {
            const passwordInput = this.parentElement.querySelector('input[type="password"], input[type="text"]');
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.textContent = '☀️';
            } else {
                passwordInput.type = 'password';
                this.textContent = '☁️';
            }
        });
    }
    
    // 登录按钮
    const loginBtn = document.querySelector('#login-page .btn-primary');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            simulateLogin();
        });
    }
    
    // 注册按钮
    const registerBtn = document.querySelector('#login-page .btn-secondary');
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            showRegisterForm();
        });
    }
}

function simulateLogin() {
    const loginBtn = document.querySelector('#login-page .btn-primary');
    const originalText = loginBtn.textContent;
    
    loginBtn.textContent = '登岛中...';
    loginBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('🏝️ 欢迎来到心晴屿！', 'success');
        showPage('home');
        loginBtn.textContent = originalText;
        loginBtn.disabled = false;
    }, 2000);
}

function showRegisterForm() {
    const loginSection = document.querySelector('.login-section');
    const registerSection = document.querySelector('.register-section');
    
    if (loginSection && registerSection) {
        loginSection.style.display = 'none';
        registerSection.classList.remove('hidden');
        registerSection.style.display = 'block';
    }
}

function setupRegistrationForm() {
    // 验证码倒计时
    const verificationBtn = document.querySelector('.cloud-countdown');
    if (verificationBtn) {
        verificationBtn.addEventListener('click', function() {
            startCountdown(this);
        });
    }
    
    // 协议确认
    const confirmBtn = document.querySelector('#login-page .btn-success');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            const checkbox = document.querySelector('.island-checkbox input[type="checkbox"]');
            if (checkbox && checkbox.checked) {
                showNotification('🎉 注册成功！欢迎成为心晴屿新岛民！', 'success');
                setTimeout(() => {
                    showPage('classification');
                }, 1500);
            } else {
                showNotification('请先阅读并同意《心晴屿隐私守护公约》', 'warning');
            }
        });
    }
}

function startCountdown(button) {
    let count = 60;
    button.style.pointerEvents = 'none';
    button.style.opacity = '0.6';
    
    const interval = setInterval(() => {
        button.textContent = `${count}s后重发`;
        count--;
        
        if (count < 0) {
            clearInterval(interval);
            button.textContent = '重新发送';
            button.style.pointerEvents = 'auto';
            button.style.opacity = '1';
        }
    }, 1000);
}

function setupClassificationForm() {
    // 用户类型选择
    const typeCards = document.querySelectorAll('.type-card');
    typeCards.forEach(card => {
        card.addEventListener('click', function() {
            typeCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            
            // 添加选中样式
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
        });
    });
    
    // 保存按钮
    const saveBtn = document.querySelector('.save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const selectedType = document.querySelector('.type-card.selected');
            if (selectedType) {
                showNotification('🏝️ 岛屿身份卡已保存！正在进入心晴屿...', 'success');
                setTimeout(() => {
                    showPage('home');
                }, 2000);
            } else {
                showNotification('请选择您的岛屿身份类型', 'warning');
            }
        });
    }
}

// ===== 页面特定初始化 =====
function initLoginPage() {
    // 添加登录页面特效
    const cloudDecoration = document.querySelector('.cloud-decoration');
    if (cloudDecoration) {
        cloudDecoration.style.animation = 'float 3s ease-in-out infinite';
    }
}

function initClassificationPage() {
    // 岛屿卡片动画
    const islandCards = document.querySelectorAll('.island-card');
    islandCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in-up');
        }, index * 200);
    });
}

function initFunctionsPage() {
    // 功能项悬停效果
    const functionItems = document.querySelectorAll('.function-item, .function-row');
    functionItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function initTherapyPage() {
    // 诊疗记录展开/收起
    const recordEnvelopes = document.querySelectorAll('.record-envelope');
    recordEnvelopes.forEach(envelope => {
        const openBtn = envelope.querySelector('.open-envelope');
        const closeBtn = envelope.querySelector('.close-envelope');
        
        if (openBtn) {
            openBtn.addEventListener('click', function() {
                showRecordDetails(envelope);
            });
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                deleteRecord(envelope);
            });
        }
    });
}

function initHealingPage() {
    // 预览按钮功能
    const previewBtns = document.querySelectorAll('.preview-btn');
    previewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const soundType = this.parentElement.querySelector('span').textContent;
            playPreviewSound(soundType, this);
        });
    });
    
    // 保存设置
    const saveBtn = document.querySelector('.healing-container .btn-primary');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            showNotification('🌱 疗愈方案已保存！', 'success');
        });
    }
}

function initProfilePage() {
    // 设置项点击效果
    const settingItems = document.querySelectorAll('.setting-item');
    settingItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            showSettingDetails(title);
        });
    });
    
    // 装修小屋按钮
    const editBtn = document.querySelector('.edit-btn');
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            showEditProfile();
        });
    }
}

// ===== 辅助函数 =====
function showRecordDetails(envelope) {
    const date = envelope.querySelector('.record-date').textContent;
    const summary = envelope.querySelector('.record-summary').textContent;
    
    const modal = createModal('诊疗记录详情', `
        <div class="record-details">
            <h3>${date} 岛屿诊疗记录</h3>
            <div class="record-content">
                <p><strong>状态摘要：</strong>${summary}</p>
                <div class="detailed-analysis">
                    <h4>详细分析</h4>
                    <ul>
                        <li>专注力光束强度：良好 (75分)</li>
                        <li>情绪云朵状态：平静稳定</li>
                        <li>建议活动：保持当前作息，适量户外活动</li>
                    </ul>
                </div>
                <div class="recommendations">
                    <h4>个性化建议</h4>
                    <p>基于您的数据分析，建议在下午2-4点进行深度工作，晚上9点后进行放松活动。</p>
                </div>
            </div>
        </div>
    `);
    
    showModal(modal);
}

function deleteRecord(envelope) {
    if (confirm('确定要删除这条诊疗记录吗？')) {
        envelope.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            envelope.remove();
            showNotification('📪 记录已删除', 'info');
        }, 300);
    }
}

function playPreviewSound(soundType, button) {
    const originalText = button.textContent;
    button.textContent = '🔊 播放中...';
    button.disabled = true;
    
    // 模拟音频播放
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        showNotification(`🎵 ${soundType} 预览播放完成`, 'info');
    }, 3000);
}

function showSettingDetails(title) {
    const settingContent = {
        '岛屿隐私守护': '管理您的个人信息查看权限和数据删除选项。',
        '登岛安全中心': '修改密码、绑定手机号等安全设置。',
        '重温岛屿公约': '查看完整的隐私保护协议内容。',
        '岛屿消息箱': '设置推送通知的类型和频率。',
        '岛屿设备管理': '管理已连接的脑电监测设备。',
        '岛屿肤色切换': '选择您喜欢的界面主题色彩。'
    };
    
    const content = settingContent[title] || '功能开发中，敬请期待...';
    
    const modal = createModal(title, `
        <div class="setting-detail">
            <p>${content}</p>
            <div class="setting-actions">
                <button class="btn btn-primary">确认设置</button>
                <button class="btn btn-secondary">取消</button>
            </div>
        </div>
    `);
    
    showModal(modal);
}

function showEditProfile() {
    const modal = createModal('装修岛屿小屋', `
        <div class="edit-profile">
            <div class="avatar-upload">
                <div class="avatar-preview">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiNGRkY4RjAiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzMCIgcj0iMTIiIGZpbGw9IiM2NkJCNkEiLz4KPHBhdGggZD0iTTIwIDY1QzIwIDU1IDI5IDQ1IDQwIDQ1UzYwIDU1IDYwIDY1IiBmaWxsPSIjNjZCQjZBIi8+Cjwvc3ZnPgo=" alt="头像">
                </div>
                <button class="btn btn-secondary">更换头像 📷</button>
            </div>
            <div class="profile-fields">
                <div class="field-group">
                    <label>岛屿昵称</label>
                    <input type="text" value="岛屿居民" class="form-input">
                </div>
                <div class="field-group">
                    <label>个性签名</label>
                    <input type="text" placeholder="在心晴屿遇见更好的自己" class="form-input">
                </div>
            </div>
            <div class="edit-actions">
                <button class="btn btn-primary">保存修改 🔨</button>
                <button class="btn btn-secondary">取消</button>
            </div>
        </div>
    `);
    
    showModal(modal);
}

// ===== 通用工具函数 =====
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    // 关闭事件
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        hideModal(modal);
    });
    
    // 点击背景关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal(modal);
        }
    });
    
    return modal;
}

function showModal(modal) {
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // 添加样式
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        margin: 5% auto;
        padding: 0;
        border-radius: 20px;
        width: 90%;
        max-width: 600px;
        box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
        animation: fadeInUp 0.3s ease-out;
        overflow: hidden;
    `;
    
    const modalHeader = modal.querySelector('.modal-header');
    if (modalHeader) {
        modalHeader.style.cssText = `
            background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%);
            padding: 20px;
            border-bottom: 1px solid #E5E7EB;
            display: flex;
            justify-content: space-between;
            align-items: center;
        `;
    }
    
    const modalBody = modal.querySelector('.modal-body');
    if (modalBody) {
        modalBody.style.cssText = `
            padding: 20px;
        `;
    }
}

function hideModal(modal) {
    modal.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => {
        modal.remove();
    }, 300);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const colors = {
        success: '#81C784',
        warning: '#FFB74D',
        error: '#F48FB1',
        info: '#64B5F6'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function setupAnimations() {
    // 添加CSS动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        .wave-item {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            padding: 8px;
            background: rgba(100, 181, 246, 0.05);
            border-radius: 8px;
        }
        
        .wave-color {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: inline-block;
        }
        
        .wave-value {
            margin-left: auto;
            font-weight: 600;
            color: var(--primary-blue);
        }
        
        .analysis-text {
            margin-top: 15px;
            padding: 15px;
            background: var(--warm-yellow);
            border-radius: 10px;
            text-align: center;
            font-weight: 500;
        }
        
        .music-progress {
            margin-top: 15px;
            padding: 10px;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 10px;
            text-align: center;
        }
        
        .progress-text {
            display: block;
            margin-top: 8px;
            font-size: 14px;
            color: var(--text-secondary);
        }
        
        .bubble-content {
            text-align: center;
        }
        
        .bubble-header {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-bottom: 10px;
            font-weight: 600;
            font-size: 16px;
        }
        
        .emotion-description {
            font-size: 14px;
            line-height: 1.5;
            color: var(--text-secondary);
            margin: 0;
        }
        
        .weather-tag {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px;
            background: var(--warm-yellow);
            border-radius: 10px;
            margin-bottom: 15px;
            font-weight: 600;
        }
        
        .diary-input h4,
        .emotion-record h4 {
            margin-bottom: 10px;
            color: var(--text-primary);
        }
        
        .diary-actions {
            text-align: center;
            margin-top: 15px;
        }
        
        .type-card.selected {
            border-color: var(--primary-blue) !important;
            box-shadow: 0 10px 30px rgba(100, 181, 246, 0.3) !important;
        }
        
        .field-group {
            margin-bottom: 15px;
        }
        
        .field-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 600;
            color: var(--text-primary);
        }
        
        .avatar-upload {
            text-align: center;
            margin-bottom: 20px;
        }
        
        .avatar-preview {
            width: 80px;
            height: 80px;
            margin: 0 auto 10px;
            border-radius: 50%;
            overflow: hidden;
            border: 3px solid var(--primary-blue);
        }
        
        .avatar-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .edit-actions,
        .setting-actions {
            display: flex;
            gap: 10px;
            justify-content: center;
            margin-top: 20px;
        }
        
        .modal-header h2 {
            margin: 0;
            color: var(--text-primary);
            font-size: 20px;
        }
    `;
    
    document.head.appendChild(style);
}

// ===== 响应式处理 =====
function handleResize() {
    const canvas = document.getElementById('brainwaveCanvas');
    if (canvas && currentPage === 'home') {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
}

window.addEventListener('resize', handleResize);

// ===== 键盘快捷键 =====
document.addEventListener('keydown', function(e) {
    // ESC 关闭模态框
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            hideModal(modal);
        });
    }
    
    // 数字键快速导航
    if (e.key >= '1' && e.key <= '7') {
        const pages = ['login', 'classification', 'home', 'functions', 'therapy', 'healing', 'profile'];
        const pageIndex = parseInt(e.key) - 1;
        if (pages[pageIndex]) {
            showPage(pages[pageIndex]);
        }
    }
});

// ===== 性能优化 =====
// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 应用性能优化
const debouncedResize = debounce(handleResize, 250);
window.addEventListener('resize', debouncedResize);

// ===== 数据持久化 =====
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.warn('无法保存到本地存储:', e);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.warn('无法从本地存储读取:', e);
        return null;
    }
}

// 保存用户偏好
function saveUserPreferences() {
    const preferences = {
        currentPage: currentPage,
        lastVisit: new Date().toISOString()
    };
    saveToLocalStorage('xinqingyu_preferences', preferences);
}

// 加载用户偏好
function loadUserPreferences() {
    const preferences = loadFromLocalStorage('xinqingyu_preferences');
    if (preferences) {
        // 可以根据偏好恢复状态
        console.log('上次访问时间:', preferences.lastVisit);
    }
}

// 页面卸载时保存状态
window.addEventListener('beforeunload', saveUserPreferences);

// 初始化时加载偏好
document.addEventListener('DOMContentLoaded', loadUserPreferences);