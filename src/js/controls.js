// 太阳系交互控制系统
class Controls {
    constructor(solarSystem) {
        this.solarSystem = solarSystem;
        this.initEventListeners();
        this.updateCurrentDate();
    }

    initEventListeners() {
        // 动画控制
        this.initAnimationControls();

        // 视角控制
        this.initViewControls();

        // 显示选项
        this.initDisplayControls();

        // 窗口大小变化
        this.initWindowResize();
    }

    initAnimationControls() {
        const speedControl = document.getElementById('speed-control');
        const speedValue = document.getElementById('speed-value');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const resetBtn = document.getElementById('reset-btn');

        // 速度控制
        speedControl.addEventListener('input', (e) => {
            const speed = parseFloat(e.target.value);
            speedValue.textContent = `${speed}x`;
            this.solarSystem.setAnimationSpeed(speed);
        });

        // 播放/暂停
        playPauseBtn.addEventListener('click', () => {
            const isAnimating = this.solarSystem.toggleAnimation();
            playPauseBtn.textContent = isAnimating ? '暂停' : '播放';

            // 更新状态栏
            this.updateAnimationStatus(isAnimating);
        });

        // 重置
        resetBtn.addEventListener('click', () => {
            this.solarSystem.reset();
            this.solarSystem.setAnimationSpeed(1);
            speedControl.value = 1;
            speedValue.textContent = '1x';
        });
    }

    initViewControls() {
        const topViewBtn = document.getElementById('top-view-btn');
        const sideViewBtn = document.getElementById('side-view-btn');
        const earthViewBtn = document.getElementById('earth-view-btn');

        topViewBtn.addEventListener('click', () => {
            this.solarSystem.setCameraView('top');
            this.highlightButton(topViewBtn);
        });

        sideViewBtn.addEventListener('click', () => {
            this.solarSystem.setCameraView('side');
            this.highlightButton(sideViewBtn);
        });

        earthViewBtn.addEventListener('click', () => {
            this.solarSystem.setCameraView('earth');
            this.highlightButton(earthViewBtn);
        });
    }

    initDisplayControls() {
        const showOrbits = document.getElementById('show-orbits');
        const showLabels = document.getElementById('show-labels');
        const showInfo = document.getElementById('show-info');

        showOrbits.addEventListener('change', (e) => {
            this.solarSystem.toggleOrbits(e.target.checked);
        });

        showLabels.addEventListener('change', (e) => {
            this.togglePlanetLabels(e.target.checked);
        });

        showInfo.addEventListener('change', (e) => {
            this.toggleInfoPanel(e.target.checked);
        });
    }

    initWindowResize() {
        window.addEventListener('resize', () => {
            this.onWindowResize();
        });
    }

    onWindowResize() {
        const container = document.getElementById('scene-container');
        const controlPanel = document.getElementById('control-panel');
        const infoPanel = document.getElementById('info-panel');
        const statusBar = document.getElementById('status-bar');

        // 响应式调整
        if (window.innerWidth <= 768) {
            controlPanel.style.width = '250px';
            controlPanel.style.left = '10px';
            infoPanel.style.width = '250px';
            infoPanel.style.left = '10px';
        } else {
            controlPanel.style.width = '300px';
            controlPanel.style.left = '20px';
            infoPanel.style.width = '300px';
            infoPanel.style.left = '20px';
        }

        if (window.innerWidth <= 480) {
            controlPanel.style.width = '200px';
            controlPanel.style.fontSize = '11px';
            infoPanel.style.width = '200px';
            infoPanel.style.fontSize = '11px';
            statusBar.style.fontSize = '10px';
        } else {
            controlPanel.style.fontSize = '';
            infoPanel.style.fontSize = '';
            statusBar.style.fontSize = '12px';
        }
    }

    highlightButton(activeButton) {
        // 移除所有按钮的激活状态
        const buttons = document.querySelectorAll('#control-panel button');
        buttons.forEach(btn => {
            btn.classList.remove('active');
        });

        // 添加激活状态到当前按钮
        activeButton.classList.add('active');
    }

    togglePlanetLabels(show) {
        this.solarSystem.planets.forEach((planetData, planetName) => {
            const labels = planetData.mesh.children.filter(child => child instanceof THREE.Sprite);
            labels.forEach(label => {
                label.visible = show;
            });
        });
    }

    toggleInfoPanel(show) {
        const infoPanel = document.getElementById('info-panel');
        infoPanel.style.display = show ? 'block' : 'none';
    }

    updateAnimationStatus(isAnimating) {
        const currentDateElement = document.getElementById('current-date');
        const status = isAnimating ? '运行中' : '已暂停';
        const now = new Date();
        currentDateElement.textContent = `模拟时间: ${now.toLocaleDateString('zh-CN')} (${status})`;
    }

    updateCurrentDate() {
        const currentDateElement = document.getElementById('current-date');
        const now = new Date();
        currentDateElement.textContent = `模拟时间: ${now.toLocaleDateString('zh-CN')} (运行中)`;
    }

    // 键盘快捷键支持
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (event) => {
            switch (event.key) {
                case ' ':
                    event.preventDefault();
                    const playPauseBtn = document.getElementById('play-pause-btn');
                    playPauseBtn.click();
                    break;
                case 'r':
                case 'R':
                    const resetBtn = document.getElementById('reset-btn');
                    resetBtn.click();
                    break;
                case '1':
                    this.solarSystem.setCameraView('top');
                    document.getElementById('top-view-btn').classList.add('active');
                    break;
                case '2':
                    this.solarSystem.setCameraView('side');
                    document.getElementById('side-view-btn').classList.add('active');
                    break;
                case '3':
                    this.solarSystem.setCameraView('earth');
                    document.getElementById('earth-view-btn').classList.add('active');
                    break;
                case 'o':
                case 'O':
                    const showOrbits = document.getElementById('show-orbits');
                    showOrbits.checked = !showOrbits.checked;
                    showOrbits.dispatchEvent(new Event('change'));
                    break;
                case 'l':
                case 'L':
                    const showLabels = document.getElementById('show-labels');
                    showLabels.checked = !showLabels.checked;
                    showLabels.dispatchEvent(new Event('change'));
                    break;
            }
        });
    }
}
