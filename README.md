# 🌌 3D 太阳系行星运转系统

一个基于 Three.js 构建的交互式 3D 太阳系可视化项目，实时模拟太阳系八大行星的运转轨迹和自转效果。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Three.js](https://img.shields.io/badge/Three.js-r128-green.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)

## ✨ 功能特性

### 🎮 核心功能
- **真实物理模拟**：基于真实天文数据的行星轨道和自转
- **3D 可视化**：使用 Three.js 渲染逼真的太阳系场景
- **交互式控制**：支持鼠标拖拽、缩放和旋转视角
- **动画控制**：可调节时间速度、暂停/播放、重置场景

### 🪐 行星系统
- **八大行星**：水星、金星、地球、火星、木星、土星、天王星、海王星
- **卫星系统**：包含月球等天然卫星
- **行星环**：土星环的真实模拟
- **星空背景**：随机生成的星空场景

### 🎨 视觉效果
- **玻璃态面板**：现代化的毛玻璃 UI 设计
- **行星纹理**：根据行星类型自动生成颜色和纹理
- **大气层效果**：部分行星具有大气层光晕
- **轨道线**：可切换显示/隐藏行星轨道

### 🎯 交互功能
- **点击选择**：点击行星查看详细信息
- **多视角切换**：俯视图、侧视图、地球视角
- **信息面板**：实时显示行星参数和描述
- **FPS 监控**：实时帧率显示

## 🚀 快速开始

### 环境要求
- 现代浏览器（支持 WebGL）
- Node.js（可选，用于本地服务器）

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/quanyipinghe/sun-system.git
cd sun-system
```

2. **启动本地服务器**

使用 http-server（推荐）：
```bash
npx http-server -p 8081 -o
```

或使用 Python：
```bash
# Python 3
python -m http.server 8081

# Python 2
python -m SimpleHTTPServer 8081
```

3. **访问应用**

在浏览器中打开：`http://localhost:8081`

## 📁 项目结构

```
sun-system/
├── index.html              # 主页面入口
├── README.md              # 项目说明文档
└── src/
    ├── css/
    │   └── styles.css     # 样式文件（玻璃态设计）
    ├── js/
    │   ├── planetData.js  # 行星数据模块
    │   ├── solarSystem.js # 太阳系核心逻辑
    │   ├── controls.js    # 控制面板逻辑
    │   └── main.js        # 应用入口
    └── assets/            # 资源文件（可选）
```

## 🎮 使用说明

### 动画控制
- **时间速度滑块**：调节行星运转速度（0-10倍速）
- **暂停/播放按钮**：控制动画播放状态
- **重置按钮**：恢复初始状态

### 视角控制
- **俯视图**：从太阳系上方俯瞰
- **侧视图**：从侧面观察行星轨道
- **地球视角**：聚焦地球的特写视角
- **鼠标拖拽**：自由旋转视角
- **鼠标滚轮**：缩放场景

### 显示选项
- **显示轨道**：切换行星轨道线的显示
- **显示标签**：切换行星名称标签
- **显示信息**：切换信息面板

### 交互操作
- **点击行星**：查看该行星的详细信息
- **信息面板**：显示行星名称、直径、轨道周期等参数

## 🌍 行星数据

项目包含八大行星的真实天文数据：

| 行星 | 轨道半径 (AU) | 公转周期 (年) | 自转周期 (天) | 直径 (km) |
|------|--------------|--------------|--------------|-----------|
| 水星 | 0.387 | 0.241 | 58.646 | 4,879 |
| 金星 | 0.723 | 0.615 | -243.018 | 12,104 |
| 地球 | 1.000 | 1.000 | 1.000 | 12,742 |
| 火星 | 1.524 | 1.881 | 1.026 | 6,779 |
| 木星 | 5.203 | 11.862 | 0.414 | 139,820 |
| 土星 | 9.537 | 29.457 | 0.444 | 116,460 |
| 天王星 | 19.191 | 84.011 | -0.718 | 50,724 |
| 海王星 | 30.069 | 164.790 | 0.671 | 49,244 |

## 🛠️ 技术栈

- **Three.js r128**：3D 图形渲染引擎
- **OrbitControls**：相机控制器
- **原生 JavaScript (ES6)**：核心逻辑
- **CSS3**：现代化 UI 设计（玻璃态效果）
- **HTML5**：页面结构

## 🎨 设计特色

### 玻璃态 UI
- 半透明背景
- 模糊效果（backdrop-filter）
- 柔和阴影和边框
- 渐变色彩

### 响应式设计
- 自适应不同屏幕尺寸
- 流畅的动画过渡
- 优化的性能表现

## 📊 性能优化

- **帧率监控**：实时 FPS 显示
- **按需渲染**：仅在需要时更新场景
- **几何体复用**：减少内存占用
- **星空优化**：使用粒子系统高效渲染

## 🔧 自定义配置

### 修改行星数据
编辑 `src/js/planetData.js` 文件中的行星参数：

```javascript
mercury: {
    name: '水星',
    orbitRadius: 0.387,    // 轨道半径
    orbitalPeriod: 0.241,  // 公转周期
    diameter: 4879,        // 直径
    color: { r: 0.55, g: 0.52, b: 0.50 }, // 颜色
    // ... 更多参数
}
```

### 调整视觉效果
修改 `src/js/solarSystem.js` 中的渲染参数：

```javascript
// 星空密度
this.createStarField(5000); // 修改星星数量

// 行星大小缩放
getRelativeSize(planetName, baseSize = 6); // 调整基础大小
```

## 🐛 已知问题

- 在低性能设备上可能出现卡顿
- 部分浏览器的 WebGL 兼容性问题
- 极端缩放时可能出现渲染异常

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 开发计划

- [ ] 添加更多天体（小行星带、彗星）
- [ ] 增强行星纹理（使用真实贴图）
- [ ] 添加时间轴功能
- [ ] 支持 VR/AR 模式
- [ ] 添加教育模式（科普信息）
- [ ] 性能优化（LOD、实例化）

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 👨‍💻 作者

**quanyipinghe**
- GitHub: [@quanyipinghe](https://github.com/quanyipinghe)

## 🙏 致谢

- [Three.js](https://threejs.org/) - 强大的 3D 图形库
- NASA - 提供真实的天文数据参考
- 所有贡献者和支持者

## 📮 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 [Issue](https://github.com/quanyipinghe/sun-system/issues)
- 发起 [Discussion](https://github.com/quanyipinghe/sun-system/discussions)

---

⭐ 如果这个项目对你有帮助，请给它一个 Star！
