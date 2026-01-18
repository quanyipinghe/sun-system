// 太阳系3D可视化系统主程序
class SolarSystemApp {
    constructor() {
        this.solarSystem = null;
        this.controls = null;
        this.isInitialized = false;
    }

    init() {
        try {
            console.log('初始化太阳系3D可视化系统...');

            // 验证Three.js是否加载
            if (typeof THREE === 'undefined') {
                throw new Error('Three.js库未正确加载');
            }
            console.log('✓ Three.js加载成功');

            // 验证DOM元素
            const sceneContainer = document.getElementById('scene-container');
            if (!sceneContainer) {
                throw new Error('找不到scene-container元素');
            }
            console.log('✓ DOM元素验证通过');

            // 简单直接的初始化流程
            console.log('开始初始化3D场景...');
            this.initSolarSystem();
            console.log('✓ 3D场景初始化完成');

            console.log('初始化控制系统...');
            this.initControls();
            console.log('✓ 控制系统初始化完成');

            this.setupEventListeners();
            this.onInitializationComplete();

        } catch (error) {
            console.error('初始化失败:', error);
            this.showError('系统初始化失败: ' + error.message);
        }
    }

    showError(message) {
        console.error('系统错误:', message);
        alert('系统错误: ' + message + '\n\n请刷新页面重试。');
    }

    // 运行时错误处理方法
    handleRuntimeError(error) {
        console.error('运行时错误:', error);
        // 可以在这里添加更复杂的错误处理逻辑
        // 例如：发送错误报告、显示用户友好的错误提示等
    }

    initSolarSystem() {
        const container = document.getElementById('scene-container');
        if (!container) {
            throw new Error('找不到场景容器元素');
        }

        this.solarSystem = new SolarSystem();
        this.solarSystem.init(container);
        this.isInitialized = true;
    }

    initControls() {
        if (!this.solarSystem) {
            throw new Error('太阳系统未初始化');
        }

        this.controls = new Controls(this.solarSystem);
        this.controls.initKeyboardShortcuts();
    }

    setupEventListeners() {
        // 页面可见性变化时暂停/恢复动画
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.solarSystem.toggleAnimation(false);
            } else {
                this.solarSystem.toggleAnimation(true);
            }
        });

        // 错误处理
        window.addEventListener('error', (event) => {
            console.error('运行时错误:', event.error);
            this.handleRuntimeError(event.error);
        });

        // 未处理的Promise拒绝
        window.addEventListener('unhandledrejection', (event) => {
            console.error('未处理的Promise拒绝:', event.reason);
            event.preventDefault();
        });
    }

    setInitialState() {
        // 设置默认的视角按钮激活状态
        const sideViewBtn = document.getElementById('side-view-btn');
        if (sideViewBtn) {
            sideViewBtn.classList.add('active');
        }

        // 设置默认的控制状态 - 动态获取当前日期
        const currentDateElement = document.getElementById('current-date');
        if (currentDateElement) {
            const now = new Date();
            currentDateElement.textContent = `模拟时间: ${now.toLocaleDateString('zh-CN')} (运行中)`;
        }
    }

    onInitializationComplete() {
        console.log('太阳系3D可视化系统初始化完成！');

        // 设置初始状态
        this.setInitialState();

        // 注意：FPS 计数器已在 SolarSystem 中实现，无需重复
    }

    // 公共API方法
    getSolarSystem() {
        return this.solarSystem;
    }

    getControls() {
        return this.controls;
    }

    isReady() {
        return this.isInitialized && this.solarSystem && this.controls;
    }
}

// 全局实例
let solarSystemApp;

// DOM加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    try {
        solarSystemApp = new SolarSystemApp();
        solarSystemApp.init();

        console.log('🌍 太阳系3D可视化系统已启动！');
        console.log('📊 系统状态:', solarSystemApp.isReady() ? '正常运行' : '初始化中...');

    } catch (error) {
        console.error('应用启动失败:', error);
        alert('应用启动失败: ' + error.message);
    }
});

// 导出到全局作用域
window.solarSystemApp = solarSystemApp;
