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
            10000 // Increased far clipping plane
        );
        this.camera.position.set(0, 300, 400); // Further back initial position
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
        // 添加事件监听器
        this.addEventListeners();
        console.log('✓ 事件监听器设置完成');

        // 初始化 OrbitControls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true; // 阻尼惯性
        this.controls.dampingFactor = 0.05;
        this.controls.minDistance = 20; // Allow closer zoom
        this.controls.maxDistance = 4000; // Increased to cover new Neptune orbit (2400+)
        this.controls.autoRotate = true; // 自动旋转演示
        this.controls.autoRotateSpeed = 0.5;
        console.log('✓ OrbitControls 初始化完成');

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
        const geometry = new THREE.BufferGeometry();
        const count = 5000;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const r = 800 + Math.random() * 800; // Far away
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Star color (white/blueish/yellowish)
            const colorType = Math.random();
            let color = new THREE.Color();
            if (colorType > 0.9) color.setHex(0xaaaaaa); // Dim
            else if (colorType > 0.7) color.setHex(0xffffff); // White
            else if (colorType > 0.5) color.setHex(0xffddaa); // Yellowish
            else color.setHex(0xaaddff); // Blueish

            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 1.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            sizeAttenuation: true
        });

        this.stars = new THREE.Points(geometry, material);
        this.scene.add(this.stars);
    }

    createSun() {
        // 1. 核心发光体 (High-intensity core)
        const sunGeometry = new THREE.SphereGeometry(15, 64, 64);

        // 自定义着色器材质 - 实现动态表面
        const noiseTexture = this.createNoiseTexture(512);

        const sunMaterial = new THREE.ShaderMaterial({
            uniforms: {
                time: { value: 0 },
                texture1: { value: noiseTexture },
                color1: { value: new THREE.Color(0xFDB813) }, // 核心黄
                color2: { value: new THREE.Color(0xF57F17) }, // 深橘红
            },
            vertexShader: `
                varying vec2 vUv;
                varying vec3 vNormal;
                void main() {
                    vUv = uv;
                    vNormal = normal;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float time;
                uniform sampler2D texture1;
                uniform vec3 color1;
                uniform vec3 color2;
                varying vec2 vUv;
                
                void main() {
                    vec4 noise = texture2D(texture1, vUv + time * 0.05);
                    vec3 finalColor = mix(color1, color2, noise.r);
                    // 增加动态亮度
                    float brightness = 1.0 + sin(time * 2.0 + vUv.y * 10.0) * 0.1;
                    gl_FragColor = vec4(finalColor * brightness, 1.0);
                }
            `
        });

        const sun = new THREE.Mesh(sunGeometry, sunMaterial);
        sun.name = 'sun';
        this.scene.add(sun);

        // 2. 也是光源
        const sunLight = new THREE.PointLight(0xffffff, 2.5, 400);
        sunLight.position.set(0, 0, 0);
        sunLight.castShadow = true;
        this.scene.add(sunLight);

        // 3. 增强版光晕 (Glow) - 使用两个层级的辉光
        // 内层辉光
        const glowGeo = new THREE.SphereGeometry(16.5, 32, 32);
        const glowMat = this.createGlowMaterial(1.2, 2.0, 0.4, new THREE.Color(0xffaa00));
        const sunGlow = new THREE.Mesh(glowGeo, glowMat);
        sunGlow.name = 'sunGlow';
        this.scene.add(sunGlow);

        // 外层大光晕
        const coronaGeo = new THREE.SphereGeometry(22, 32, 32);
        const coronaMat = this.createGlowMaterial(0.5, 4.0, 0.2, new THREE.Color(0xff4400));
        const sunCorona = new THREE.Mesh(coronaGeo, coronaMat);
        sunCorona.name = 'sunCorona';
        this.scene.add(sunCorona);
    }

    // 辅助：生成噪声纹理
    createNoiseTexture(size) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const imgData = ctx.createImageData(size, size);
        for (let i = 0; i < imgData.data.length; i += 4) {
            const val = Math.random() * 255;
            imgData.data[i] = val;
            imgData.data[i + 1] = val;
            imgData.data[i + 2] = val;
            imgData.data[i + 3] = 255;
        }
        ctx.putImageData(imgData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    // 辅助：通用辉光材质 (Fresnel)
    createGlowMaterial(c, p, scale, color) {
        return new THREE.ShaderMaterial({
            uniforms: {
                c: { value: c },
                p: { value: p },
                glowColor: { value: color },
                viewVector: { value: new THREE.Vector3() }
            },
            vertexShader: `
                uniform vec3 viewVector;
                uniform float c;
                uniform float p;
                varying float intensity;
                void main() {
                    vec3 vNormal = normalize(normalMatrix * normal);
                    vec3 vNormel = normalize(normalMatrix * viewVector);
                    intensity = pow(c - dot(vNormal, vNormel), p);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 glowColor;
                varying float intensity;
                void main() {
                    vec3 glow = glowColor * intensity;
                    gl_FragColor = vec4(glow, 1.0);
                }
            `,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            transparent: true
        });
    }

    createPlanets() {
        const planetNames = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

        planetNames.forEach(planetName => {
            this.createPlanet(planetName);
        });

        // 创建小行星带 (Between Mars and Jupiter)
        this.createAsteroidBelt();
    }

    createAsteroidBelt() {
        const particleCount = 2000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const innerR = window.planetData.getOrbitRadius('mars') + 50;
        const outerR = window.planetData.getOrbitRadius('jupiter') - 50;

        for (let i = 0; i < particleCount; i++) {
            // 环形分布
            const angle = Math.random() * Math.PI * 2;
            const radius = innerR + Math.random() * (outerR - innerR);
            // 稍微有些高度散布
            const spreadY = (Math.random() - 0.5) * 20;

            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = spreadY;
            positions[i * 3 + 2] = Math.sin(angle) * radius;

            // 灰褐色
            const gray = 0.5 + Math.random() * 0.3;
            colors[i * 3] = gray;
            colors[i * 3 + 1] = gray * 0.9;
            colors[i * 3 + 2] = gray * 0.8;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 2,
            vertexColors: true,
            sizeAttenuation: true
        });

        const asteroidBelt = new THREE.Points(geometry, material);
        asteroidBelt.name = 'asteroidBelt';
        // 缓慢旋转
        asteroidBelt.userData = { rotationSpeed: 0.0005 };

        this.scene.add(asteroidBelt);
    }

    createPlanet(planetName) {
        const planetInfo = window.planetData.getPlanet(planetName);

        const orbitRadius = window.planetData.getOrbitRadius(planetName);
        const size = window.planetData.getRelativeSize(planetName);
        const segments = 64; // High fidelity

        // 1. 生成程序化纹理
        const texture = this.createPlanetTexture(planetInfo);

        const planetGeometry = new THREE.SphereGeometry(size, segments, segments);
        const planetMaterial = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.7,
            metalness: 0.1
        });

        const planet = new THREE.Mesh(planetGeometry, planetMaterial);
        planet.castShadow = true;
        planet.receiveShadow = true;
        planet.name = planetName;

        // 初始位置
        planet.position.set(orbitRadius, 0, 0);

        // 2. 也是大气层 (Atmosphere) - 仅当且仅当有定义时
        if (planetInfo.visual.atmosphereColor) {
            const atmoColor = new THREE.Color(planetInfo.visual.atmosphereColor.r, planetInfo.visual.atmosphereColor.g, planetInfo.visual.atmosphereColor.b);
            const atmoGeo = new THREE.SphereGeometry(size + 0.2, 64, 64);
            const atmoMat = this.createGlowMaterial(0.3, 4.0, 1.2, atmoColor);
            const atmosphere = new THREE.Mesh(atmoGeo, atmoMat);
            atmosphere.name = planetName + '_atmosphere';
            planet.add(atmosphere); // Add as child
        }

        // 3. 行星环 (Rings)
        if (planetInfo.rings) {
            this.createRings(planet, planetInfo.rings, size);
        }

        // 4. 卫星 (Moons)
        if (planetInfo.satellites) {
            planetInfo.satellites.forEach(moonData => {
                this.createMoon(planet, moonData, size);
            });
        }

        // 轨道和标签
        this.createOrbit(planetName, orbitRadius);
        this.createPlanetLabel(planetName, planet);

        this.scene.add(planet);
        this.planets.set(planetName, {
            mesh: planet,
            data: planetInfo,
            orbitRadius: orbitRadius,
            orbitalAngle: Math.random() * Math.PI * 2,
            rotationAngle: 0
        });
    }

    createPlanetTexture(planetInfo) {
        const type = planetInfo.visual.textureType;
        const color = planetInfo.visual.colorHex;

        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // 填充底色
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1024, 512);

        // 根据类型添加细节
        if (type === 'gas_giant_1' || type === 'gas_giant_2') {
            // 条纹
            for (let i = 0; i < 20; i++) {
                ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.2})`;
                ctx.fillRect(0, Math.random() * 512, 1024, Math.random() * 50);
            }
        } else if (type === 'rocky') {
            // 撞击坑/噪点
            for (let i = 0; i < 500; i++) {
                ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.3})`;
                const x = Math.random() * 1024;
                const y = Math.random() * 512;
                const r = Math.random() * 5;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (type === 'earth') {
            // 简易大陆形状
            ctx.fillStyle = '#2E7D32'; // Green
            for (let i = 0; i < 10; i++) {
                const x = Math.random() * 1024;
                const y = Math.random() * 512;
                const r = Math.random() * 100 + 50;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const tex = new THREE.CanvasTexture(canvas);
        return tex;
    }

    createRings(planet, ringData, planetSize) {
        const innerRadius = planetSize * ringData.innerRadius;
        const outerRadius = planetSize * ringData.outerRadius;

        const geometry = new THREE.RingGeometry(innerRadius, outerRadius, 64);
        var pos = geometry.attributes.position;
        var v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
            v3.fromBufferAttribute(pos, i);
            geometry.attributes.uv.setXY(i, v3.length() < (innerRadius + outerRadius) / 2 ? 0 : 1, 1);
        }

        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color(ringData.color.r, ringData.color.g, ringData.color.b),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: ringData.opacity
        });

        const rings = new THREE.Mesh(geometry, material);
        rings.rotation.x = Math.PI / 2; // Flat
        planet.add(rings);
    }

    createMoon(planet, moonData, planetSize) {
        const size = planetSize * moonData.sizeScale;
        const geometry = new THREE.SphereGeometry(size, 32, 32);
        const material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(moonData.color.r, moonData.color.g, moonData.color.b),
            roughness: 0.9
        });

        const moon = new THREE.Mesh(geometry, material);
        moon.name = 'moon_' + moonData.englishName.toLowerCase(); // 设置名称用于点击识别
        const distance = planetSize + (moonData.orbitRadius * 100); // 调整距离

        // 存储moon数据以便动画和信息显示
        moon.userData = {
            distance: distance,
            angle: Math.random() * Math.PI * 2,
            speed: moonData.orbitSpeed * 0.001, // Scale speed
            moonInfo: moonData // 保存月亮完整数据
        };

        // 初始位置
        moon.position.set(distance, 0, 0);

        planet.add(moon);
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

        // 窗口大小变化监听（只添加一次）
        window.addEventListener('resize', () => {
            this.onWindowResize();
        });

        // 鼠标点击检测
        container.addEventListener('click', (event) => {
            // 停止自动旋转
            if (this.controls) {
                this.controls.autoRotate = false;
            }

            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            this.raycaster.setFromCamera(this.mouse, this.camera);
            // 使用 true 参数递归检测子对象（包括月亮）
            const intersects = this.raycaster.intersectObjects(this.scene.children, true);

            if (intersects.length > 0) {
                const clickedObject = intersects[0].object;

                // 忽略光晕和小行星带
                if (clickedObject.name === 'sunGlow' || clickedObject.name === 'sunCorona' || clickedObject.name === 'asteroidBelt') {
                    return;
                }

                // 处理太阳点击
                if (clickedObject.name === 'sun') {
                    this.showSunInfo();
                    return;
                }

                // 处理月亮点击
                if (clickedObject.name && clickedObject.name.startsWith('moon_')) {
                    this.showMoonInfo(clickedObject);
                    return;
                }

                // 处理行星点击（排除大气层）
                if (clickedObject.name && !clickedObject.name.includes('atmosphere')) {
                    this.showPlanetInfo(clickedObject.name);
                }
            }
        });
    }

    focusOnPlanet(object) {
        if (this.controls) {
            this.controls.target.copy(object.position);
            this.controls.update();
        }
        // 注意：resize 事件监听器已在 init() 中通过 addEventListeners() 设置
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

    showSunInfo() {
        const sunInfo = window.planetData.getSun();
        const infoPanel = document.getElementById('planet-info');

        infoPanel.innerHTML = `
            <h4>${sunInfo.name} (${sunInfo.englishName})</h4>
            <div class="info-row">
                <span class="info-label">类型:</span>
                <span>恒星 (G型主序星)</span>
            </div>
            <div class="info-row">
                <span class="info-label">直径:</span>
                <span>${sunInfo.diameter.toLocaleString()} km</span>
            </div>
            <div class="info-row">
                <span class="info-label">表面温度:</span>
                <span>约 5,500 °C</span>
            </div>
            <div class="info-row">
                <span class="info-label">核心温度:</span>
                <span>约 15,000,000 °C</span>
            </div>
            <div class="info-row">
                <span class="info-label">质量:</span>
                <span>地球的 333,000 倍</span>
            </div>
            <div class="info-row">
                <span class="info-label">颜色:</span>
                <span style="color: ${sunInfo.visual.colorHex}">●</span>
            </div>
            <p style="margin-top: 10px; font-size: 11px; opacity: 0.8;">
                ${sunInfo.description}
            </p>
        `;
    }

    showMoonInfo(moonObject) {
        const moonInfo = moonObject.userData.moonInfo;
        const infoPanel = document.getElementById('planet-info');

        infoPanel.innerHTML = `
            <h4>${moonInfo.name} (${moonInfo.englishName})</h4>
            <div class="info-row">
                <span class="info-label">类型:</span>
                <span>天然卫星</span>
            </div>
            <div class="info-row">
                <span class="info-label">相对大小:</span>
                <span>地球的 ${(moonInfo.sizeScale * 100).toFixed(0)}%</span>
            </div>
            <div class="info-row">
                <span class="info-label">轨道半径:</span>
                <span>约 384,400 km</span>
            </div>
            <div class="info-row">
                <span class="info-label">公转周期:</span>
                <span>约 27.3 天</span>
            </div>
            <p style="margin-top: 10px; font-size: 11px; opacity: 0.8;">
                ${moonInfo.description}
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
        // 更新 shader viewVector（无论是否暂停都需要，用于正确渲染光晕效果）
        this.updateShaderUniforms();

        // 如果暂停，不更新行星位置
        if (!this.isAnimating) return;

        const scaledDelta = deltaTime * this.animationSpeed;

        // 1. 更新太阳 Shader uniform（时间相关动画）
        const sun = this.scene.getObjectByName('sun');
        if (sun && sun.material.uniforms) {
            sun.material.uniforms.time.value += scaledDelta * 0.001;
        }

        // 2. 更新行星位置
        this.planets.forEach((planetData, planetName) => {
            // 公转
            const orbitalSpeed = window.planetData.getOrbitalSpeed(planetName);
            planetData.orbitalAngle += orbitalSpeed * scaledDelta;

            const x = Math.cos(planetData.orbitalAngle) * planetData.orbitRadius;
            const z = Math.sin(planetData.orbitalAngle) * planetData.orbitRadius;
            planetData.mesh.position.set(x, 0, z);

            // 自转
            const rotationSpeed = window.planetData.getRotationSpeed(planetName);
            planetData.mesh.rotation.y += rotationSpeed * scaledDelta;

            // 3. 卫星动画 (Moons)
            planetData.mesh.children.forEach(child => {
                if (child.userData && child.userData.speed) {
                    child.userData.angle += child.userData.speed * scaledDelta;
                    child.position.set(
                        Math.cos(child.userData.angle) * child.userData.distance,
                        0,
                        Math.sin(child.userData.angle) * child.userData.distance
                    );
                }
            });
        });

        this.time += scaledDelta;
    }

    // 更新 shader 的 viewVector（用于光晕效果）
    updateShaderUniforms() {
        // 大气层 Shader camera 向量更新
        this.planets.forEach((planetData) => {
            planetData.mesh.children.forEach(child => {
                if (child.name.includes('atmosphere') && child.material.uniforms) {
                    child.material.uniforms.viewVector.value = new THREE.Vector3().subVectors(
                        this.camera.position,
                        child.getWorldPosition(new THREE.Vector3())
                    );
                }
            });
        });

        // 太阳光晕 Shader camera 向量
        const sunGlow = this.scene.getObjectByName('sunGlow');
        if (sunGlow && sunGlow.material.uniforms) {
            sunGlow.material.uniforms.viewVector.value = new THREE.Vector3().subVectors(
                this.camera.position,
                sunGlow.position
            );
        }
        const sunCorona = this.scene.getObjectByName('sunCorona');
        if (sunCorona && sunCorona.material.uniforms) {
            sunCorona.material.uniforms.viewVector.value = new THREE.Vector3().subVectors(
                this.camera.position,
                sunCorona.position
            );
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const currentTime = performance.now();
        // 计算 deltaTime，但限制最大值避免跳帧
        const deltaTime = Math.min(currentTime - this.lastTime, 16);
        // 无论是否暂停，都更新 lastTime，避免恢复时 deltaTime 过大导致位置跳跃
        this.lastTime = currentTime;

        // 只有在动画播放时才更新行星位置
        this.updateAnimation(deltaTime);

        // 星空缓慢旋转（只在播放时）
        if (this.stars && this.isAnimating) {
            this.stars.rotation.y += 0.0002 * (deltaTime / 16);
        }

        // 小行星带旋转（只在播放时）
        const belt = this.scene.getObjectByName('asteroidBelt');
        if (belt && this.isAnimating) {
            belt.rotation.y += belt.userData.rotationSpeed * (deltaTime / 16);
        }

        // 更新控制器
        if (this.controls) {
            this.controls.update();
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

    toggleAnimation(forceState) {
        // 支持可选参数：true 强制播放，false 强制暂停，undefined 切换状态
        if (typeof forceState === 'boolean') {
            this.isAnimating = forceState;
        } else {
            this.isAnimating = !this.isAnimating;
        }

        // 当暂停时，也暂停相机的自动旋转，避免视觉干扰
        if (!this.isAnimating && this.controls) {
            this.controls.autoRotate = false;
        }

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
            top: { pos: [0, 800, 0], look: [0, 0, 0] },
            side: { pos: [0, 100, 600], look: [0, 0, 0] },
            earth: { pos: [0, 20, 150], look: [0, 0, 0] } // 简单示例，理想情况应跟随地球
        };

        const view = positions[viewType];
        if (view) {
            // 平滑过渡 (Lerp logic would be better, but direct set for now)
            this.camera.position.set(...view.pos);
            this.camera.lookAt(...view.look);
            if (this.controls) {
                this.controls.target.set(...view.look);
                this.controls.update();
                this.controls.autoRotate = false; // 用户交互后停止自动旋转
            }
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
