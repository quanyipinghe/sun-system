// 太阳系3D渲染核心模块
class SolarSystem {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.planets = new Map();
        this.orbits = new Map();
        this.labels = new Map();
        this.animationSpeed = 1;
        this.isAnimating = true;
        this.time = 0;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        // 性能优化属性
        this.lastTime = performance.now();
        this.needsRender = true;
        this.stars = null;
        this.fpsCounter = { frames: 0, lastTime: performance.now(), fps: 60 };
    }

    loadBackground() {
        // 创建星空纹理
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');
        
        // 绘制星空背景
        const gradient = ctx.createRadialGradient(512, 512, 0, 512, 512, 512);
        gradient.addColorStop(0, '#000033');
        gradient.addColorStop(1, '#000000');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1024, 1024);
        
        // 添加星星
        for (let i = 0; i < 500; i++) {
            const x = Math.random() * 1024;
            const y = Math.random() * 1024;
            const size = Math.random() * 2 + 1;
            const brightness = Math.random() * 0.8 + 0.2;
            
            ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, 2 * Math.PI);
            ctx.fill();
        }
        
        // 创建背景纹理并应用到场景
        if (this.scene) {
            this.scene.background = new THREE.CanvasTexture(canvas);
        }
    }

    init(container) {
        console.log('SolarSystem.init() 开始...');
        
        // 初始化Three.js场景
        this.scene = new THREE.Scene();
        
        // 创建星空背景纹理
        this.loadBackground();
        console.log('✓ 场景创建完成');
        
        // 设置相机（优化FOV）
        this.camera = new THREE.PerspectiveCamera(
            35,  // 优化FOV：35度，提供更好透视效果
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 150, 100);
        this.camera.lookAt(0, 0, 0);
        console.log('✓ 相机设置完成');
        
        // 设置渲染器（性能优化）
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        console.log('✓ 渲染器创建完成');
        
        // 添加到DOM
        container.appendChild(this.renderer.domElement);
        console.log('✓ 渲染器添加到DOM');
        
        // 性能优化：限制像素比
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // 阴影优化
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.shadowMap.autoUpdate = false;
        console.log('✓ 阴影设置完成');
        
        // 添加环境光
        const ambientLight = new THREE.AmbientLight(0x333333);
        this.scene.add(ambientLight);
        
        // 添加点光源（太阳）
        const sunLight = new THREE.PointLight(0xffffff, 2, 300);
        sunLight.position.set(0, 0, 0);
        sunLight.castShadow = true;
        this.scene.add(sunLight);
        
        // 添加星空背景
        this.createStarField();
        
        // 创建太阳
        console.log('开始创建太阳...');
        this.createSun();
        console.log('✓ 太阳创建完成');
        
        // 创建所有行星
        console.log('开始创建行星...');
        this.createPlanets();
        console.log('✓ 行星创建完成');
        
        // 添加事件监听器
        this.addEventListeners();
        console.log('✓ 事件监听器设置完成');
        
        // 开始动画循环
        console.log('开始动画循环...');
        this.animate();
        console.log('✓ 动画循环启动完成');
    }

    // 动态分段数优化（基于距离）
    getOptimalSegments(distance) {
        if (distance < 50) return 64;    // 近行星
        if (distance < 100) return 48;   // 中等距离
        return 32;                       // 远行星
    }

    createStarField() {
        // 高性能星空粒子系统（优化版）
        const particleCount = 5000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        // 球形分布星空
        for (let i = 0; i < particleCount; i++) {
            const r = 800 + Math.random() * 1200; // 距离范围
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
            
            // 随机星色（偏白色调）
            const brightness = Math.random() * 0.3 + 0.7;
            colors[i * 3] = brightness;
            colors[i * 3 + 1] = brightness;
            colors[i * 3 + 2] = brightness;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // 优化PointsMaterial
        const starsMaterial = new THREE.PointsMaterial({
            size: 1.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        this.stars = new THREE.Points(geometry, starsMaterial);
        this.scene.add(this.stars);
    }

    createSun() {
        // 创建太阳（使用IcosahedronGeometry提供更圆滑效果）
        const sunGeometry = new THREE.IcosahedronGeometry(15, 3);
        const sunMaterial = new THREE.MeshBasicMaterial({
            color: 0xffff00,
            emissive: 0xffff00,
            emissiveIntensity: 2
        });
        
        const sun = new THREE.Mesh(sunGeometry, sunMaterial);
        sun.name = 'sun';
        this.scene.add(sun);
        
        // 优化太阳光源（PointLight with higher intensity）
        const sunLight = new THREE.PointLight(0xffffff, 2000, 0, 400);
        sunLight.position.set(0, 0, 0);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        this.scene.add(sunLight);
        
        // 添加高级太阳光晕效果（使用Fresnel Shader）
        this.createSunGlow(sun);
    }

    // 创建太阳光晕（Fresnel Shader效果）
    createSunGlow(sun) {
        const glowGeometry = new THREE.SphereGeometry(18, 32, 32);
        
        const glowMaterial = new THREE.ShaderMaterial({
            uniforms: {
                color1: { value: new THREE.Color(0xffff99) },
                color2: { value: new THREE.Color(0x000000) },
                fresnelBias: { value: 0.2 },
                fresnelScale: { value: 1.5 },
                fresnelPower: { value: 4.0 }
            },
            vertexShader: `
                varying float vReflectionFactor;
                uniform float fresnelBias;
                uniform float fresnelScale;
                uniform float fresnelPower;
                void main() {
                    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                    vec3 worldNormal = normalize(mat3(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz) * normal);
                    vec3 I = worldPosition.xyz - cameraPosition;
                    vReflectionFactor = fresnelBias + fresnelScale * pow(1.0 + dot(normalize(I), worldNormal), fresnelPower);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                uniform vec3 color1;
                uniform vec3 color2;
                varying float vReflectionFactor;
                void main() {
                    float f = clamp(vReflectionFactor, 0.0, 1.0);
                    gl_FragColor = vec4(mix(color2, color1, vec3(f)), f);
                }
            `,
            transparent: true,
            blending: THREE.AdditiveBlending,
            side: THREE.BackSide
        });
        
        const sunGlow = new THREE.Mesh(glowGeometry, glowMaterial);
        sunGlow.name = 'sunGlow';
        this.scene.add(sunGlow);
    }

    createPlanets() {
        const planetNames = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
        
        planetNames.forEach(planetName => {
            this.createPlanet(planetName);
        });
    }

    createPlanet(planetName) {
        const planetInfo = window.planetData.getPlanet(planetName);
        
        // 动态分段数优化（基于距离）
        const orbitRadius = window.planetData.getOrbitRadius(planetName, 50);
        const size = window.planetData.getRelativeSize(planetName, 2);
        const segments = this.getOptimalSegments(orbitRadius);
        
        // 优化几何体：IcosahedronGeometry提供更圆滑效果
        const planetGeometry = orbitRadius < 100 ? 
            new THREE.SphereGeometry(size, segments, segments) :
            new THREE.IcosahedronGeometry(size, Math.floor(segments / 8));
        
        // 创建行星材质（支持光照）
        const planetMaterial = new THREE.MeshStandardMaterial({
            color: new THREE.Color(planetInfo.color.r, planetInfo.color.g, planetInfo.color.b),
            roughness: 0.8,
            metalness: 0.1
        });
        
        // 创建行星网格
        const planet = new THREE.Mesh(planetGeometry, planetMaterial);
        planet.castShadow = true;
        planet.receiveShadow = true;
        planet.name = planetName;
        
        // 设置初始位置
        planet.position.set(orbitRadius, 0, 0);
        
        // 创建轨道（使用RingGeometry优化）
        this.createOrbit(planetName, orbitRadius);
        
        // 创建标签
        this.createPlanetLabel(planetName, planet);
        
        // 添加到场景
        this.scene.add(planet);
        this.planets.set(planetName, {
            mesh: planet,
            data: planetInfo,
            orbitRadius: orbitRadius,
            orbitalAngle: Math.random() * Math.PI * 2, // 随机起始位置
            rotationAngle: 0
        });
    }

    createOrbit(planetName, radius) {
        const orbitPoints = [];
        for (let i = 0; i <= 64; i++) {
            const angle = (i / 64) * Math.PI * 2;
            orbitPoints.push(new THREE.Vector3(
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
            ));
        }
        
        const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
        const orbitMaterial = new THREE.LineBasicMaterial({
            color: 0x444444,
            transparent: true,
            opacity: 0.3
        });
        
        const orbit = new THREE.Line(orbitGeometry, orbitMaterial);
        orbit.name = `${planetName}_orbit`;
        this.scene.add(orbit);
        this.orbits.set(planetName, orbit);
    }

    createPlanetLabel(planetName, planet) {
        // 创建2D标签（使用精灵）
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        // 绘制标签文本
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, 256, 64);
        ctx.fillStyle = '#ffffff';
        ctx.font = '20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(window.planetData.getPlanet(planetName).name, 128, 40);
        
        // 创建纹理
        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
        const sprite = new THREE.Sprite(spriteMaterial);
        sprite.scale.set(8, 2, 1);
        sprite.position.set(0, window.planetData.getRelativeSize(planetName, 2) + 2, 0);
        
        planet.add(sprite);
    }

    addEventListeners() {
        const container = document.getElementById('scene-container');
        
        // 鼠标点击检测
        container.addEventListener('click', (event) => {
            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
            
            this.raycaster.setFromCamera(this.mouse, this.camera);
            const intersects = this.raycaster.intersectObjects(this.scene.children);
            
            if (intersects.length > 0) {
                const clickedObject = intersects[0].object;
                if (clickedObject.name !== 'sunGlow') {
                    this.showPlanetInfo(clickedObject.name);
                }
            }
        });
        
        // 窗口大小变化
        window.addEventListener('resize', () => {
            this.onWindowResize();
        });
    }

    showPlanetInfo(planetName) {
        const planetInfo = window.planetData.getPlanet(planetName);
        const infoPanel = document.getElementById('planet-info');
        
        infoPanel.innerHTML = `
            <h4>${planetInfo.name} (${planetInfo.englishName})</h4>
            <div class="info-row">
                <span class="info-label">轨道半径:</span>
                <span>${planetInfo.orbitRadius.toFixed(3)} AU</span>
            </div>
            <div class="info-row">
                <span class="info-label">公转周期:</span>
                <span>${planetInfo.orbitalPeriod.toFixed(3)} 地球年</span>
            </div>
            <div class="info-row">
                <span class="info-label">自转周期:</span>
                <span>${Math.abs(planetInfo.rotationPeriod).toFixed(1)} 地球日</span>
            </div>
            <div class="info-row">
                <span class="info-label">直径:</span>
                <span>${planetInfo.diameter.toLocaleString()} km</span>
            </div>
            <div class="info-row">
                <span class="info-label">轨道倾角:</span>
                <span>${planetInfo.orbitalInclination.toFixed(1)}°</span>
            </div>
            <div class="info-row">
                <span class="info-label">颜色:</span>
                <span style="color: ${planetInfo.visual.colorHex}">●</span>
            </div>
            <p style="margin-top: 10px; font-size: 11px; opacity: 0.8;">
                ${planetInfo.description}
            </p>
        `;
    }

    onWindowResize() {
        const container = document.getElementById('scene-container');
        this.camera.aspect = container.clientWidth / container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(container.clientWidth, container.clientHeight);
    }

    updateAnimation(deltaTime) {
        if (!this.isAnimating) return;
        
        const scaledDelta = deltaTime * this.animationSpeed;
        
        // 更新行星位置和旋转
        this.planets.forEach((planetData, planetName) => {
            // 更新轨道角度
            const orbitalSpeed = window.planetData.getOrbitalSpeed(planetName, 0.1);
            planetData.orbitalAngle += orbitalSpeed * scaledDelta;
            
            // 更新位置
            const x = Math.cos(planetData.orbitalAngle) * planetData.orbitRadius;
            const z = Math.sin(planetData.orbitalAngle) * planetData.orbitRadius;
            planetData.mesh.position.set(x, 0, z);
            
            // 更新自转
            const rotationSpeed = window.planetData.getRotationSpeed(planetName, 0.5);
            planetData.mesh.rotation.y += rotationSpeed * scaledDelta;
            
            // 更新标签位置
            const label = planetData.mesh.children.find(child => child instanceof THREE.Sprite);
            if (label) {
                label.position.set(0, window.planetData.getRelativeSize(planetName, 2) + 2, 0);
            }
        });
        
        // 更新太阳自转
        const sun = this.scene.getObjectByName('sun');
        if (sun) {
            sun.rotation.y += 0.001 * scaledDelta;
        }
        
        // 太阳发光效果
        const sunGlow = this.scene.getObjectByName('sunGlow');
        if (sunGlow) {
            sunGlow.rotation.y += 0.002 * scaledDelta;
            sunGlow.scale.setScalar(1 + Math.sin(this.time * 0.001) * 0.1);
        }
        
        this.time += scaledDelta;
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        const currentTime = performance.now();
        const deltaTime = Math.min(currentTime - this.lastTime, 16); // 限制最大deltaTime
        this.lastTime = currentTime;
        
        this.updateAnimation(deltaTime);
        
        // 星空缓慢旋转
        if (this.stars) {
            this.stars.rotation.y += 0.0002 * (deltaTime / 16);
        }
        
        // 更新FPS计数器（每秒更新一次）
        this.updateFPSCounter();
        
        // 按需渲染（优化性能）
        this.needsRender = true;
        this.render();
    }

    // 优化的渲染方法（按需渲染）
    render() {
        if (this.needsRender) {
            this.renderer.render(this.scene, this.camera);
            this.needsRender = false;
        }
    }

    updateFPSCounter() {
        // 精确的FPS计数器（每秒更新一次）
        this.fpsCounter.frames++;
        const currentTime = performance.now();
        
        if (currentTime >= this.fpsCounter.lastTime + 1000) {
            this.fpsCounter.fps = Math.round((this.fpsCounter.frames * 1000) / (currentTime - this.fpsCounter.lastTime));
            this.fpsCounter.frames = 0;
            this.fpsCounter.lastTime = currentTime;
            
            const fpsElement = document.getElementById('fps-counter');
            if (fpsElement) {
                fpsElement.textContent = `FPS: ${this.fpsCounter.fps}`;
                
                // 性能警告颜色
                if (this.fpsCounter.fps < 30) {
                    fpsElement.style.color = '#ff6b6b';
                } else if (this.fpsCounter.fps < 50) {
                    fpsElement.style.color = '#ffa500';
                } else {
                    fpsElement.style.color = '#4CAF50';
                }
            }
        }
    }

    // 公共方法
    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
    }

    toggleAnimation() {
        this.isAnimating = !this.isAnimating;
        return this.isAnimating;
    }

    reset() {
        this.planets.forEach(planetData => {
            planetData.orbitalAngle = 0;
        });
        this.time = 0;
    }

    setCameraView(viewType) {
        const positions = {
            top: { pos: [0, 200, 0], look: [0, 0, 0] },
            side: { pos: [0, 0, 200], look: [0, 0, 0] },
            earth: { pos: [0, 0, 150], look: [0, 0, 0] }
        };
        
        const view = positions[viewType];
        if (view) {
            this.camera.position.set(...view.pos);
            this.camera.lookAt(...view.look);
        }
    }

    toggleOrbits(show) {
        this.orbits.forEach(orbit => {
            orbit.visible = show;
        });
    }

    toggleLabels(show) {
        this.labels.forEach(label => {
            label.visible = show;
        });
    }
}