// 太阳系行星数据模块
class PlanetData {
    constructor() {
        this.planets = {
            mercury: {
                name: '水星',
                englishName: 'Mercury',
                orbitRadius: 0.387, // AU
                orbitalPeriod: 0.241, // 地球年
                rotationPeriod: 58.646, // 地球日
                diameter: 4879, // km
                closestDistance: 0.613, // AU
                farthestDistance: 1.387, // AU
                orbitalInclination: 7.005, // 度
                color: { r: 0.55, g: 0.52, b: 0.50 },
                visual: {
                    colorHex: '#8C8480',
                    surface: '布满撞击坑，类似月球',
                    atmosphere: '极稀薄，主要由氦、钠、氧组成'
                },
                sizeScale: 1.0,
                orbitalSpeed: 4.1,
                rotationSpeed: 0.017,
                description: '距离太阳最近的行星，表面温度变化极大，从-180°C到430°C。'
            },
            venus: {
                name: '金星',
                englishName: 'Venus',
                orbitRadius: 0.723, // AU
                orbitalPeriod: 0.615, // 地球年
                rotationPeriod: -243.018, // 地球日 (逆行)
                diameter: 12104, // km
                closestDistance: 0.277, // AU
                farthestDistance: 1.723, // AU
                orbitalInclination: 3.395, // 度
                color: { r: 0.90, g: 0.76, b: 0.55 },
                visual: {
                    colorHex: '#E5C28C',
                    surface: '浓密云层覆盖，无法直接观测表面',
                    atmosphere: '96.5% CO₂，厚硫酸云层'
                },
                sizeScale: 2.5,
                orbitalSpeed: 1.6,
                rotationSpeed: -0.004,
                description: '被称为"启明星"，拥有太阳系中最稠密的大气层，温室效应导致表面温度高达462°C。'
            },
            earth: {
                name: '地球',
                englishName: 'Earth',
                orbitRadius: 1.000, // AU
                orbitalPeriod: 1.000, // 地球年
                rotationPeriod: 1.000, // 地球日
                diameter: 12742, // km
                closestDistance: 0, // AU (基准)
                farthestDistance: 0, // AU
                orbitalInclination: 0.000, // 度
                color: { r: 0.25, g: 0.45, b: 0.85 },
                visual: {
                    colorHex: '#4073D9',
                    surface: '70%海洋，30%陆地',
                    atmosphere: '78% N₂, 21% O₂'
                },
                sizeScale: 2.6,
                orbitalSpeed: 1.0,
                rotationSpeed: 1.0,
                description: '我们的家园，太阳系中唯一已知拥有生命的行星，拥有液态水和适宜的大气层。'
            },
            mars: {
                name: '火星',
                englishName: 'Mars',
                orbitRadius: 1.524, // AU
                orbitalPeriod: 1.881, // 地球年
                rotationPeriod: 1.026, // 地球日
                diameter: 6779, // km
                closestDistance: 0.524, // AU
                farthestDistance: 2.524, // AU
                orbitalInclination: 1.850, // 度
                color: { r: 0.78, g: 0.35, b: 0.22 },
                visual: {
                    colorHex: '#C75938',
                    surface: '有极冠、峡谷、火山',
                    atmosphere: '稀薄，95% CO₂'
                },
                sizeScale: 1.4,
                orbitalSpeed: 0.53,
                rotationSpeed: 0.97,
                description: '红色星球，因氧化铁尘埃而呈现红色。拥有太阳系中最大的火山——奥林帕斯山。'
            },
            jupiter: {
                name: '木星',
                englishName: 'Jupiter',
                orbitRadius: 5.203, // AU
                orbitalPeriod: 11.862, // 地球年
                rotationPeriod: 0.414, // 地球日
                diameter: 139820, // km
                closestDistance: 4.203, // AU
                farthestDistance: 6.203, // AU
                orbitalInclination: 1.305, // 度
                color: { r: 0.82, g: 0.65, b: 0.48 },
                visual: {
                    colorHex: '#D1A67A',
                    surface: '明显的带状云层结构',
                    atmosphere: '主要由氢和氦组成'
                },
                sizeScale: 8.0,
                orbitalSpeed: 0.08,
                rotationSpeed: 2.4,
                description: '太阳系最大的行星，质量超过其他所有行星质量总和，拥有著名的大红斑风暴。'
            },
            saturn: {
                name: '土星',
                englishName: 'Saturn',
                orbitRadius: 9.537, // AU
                orbitalPeriod: 29.457, // 地球年
                rotationPeriod: 0.444, // 地球日
                diameter: 116460, // km
                closestDistance: 8.537, // AU
                farthestDistance: 10.537, // AU
                orbitalInclination: 2.485, // 度
                color: { r: 0.92, g: 0.84, b: 0.68 },
                visual: {
                    colorHex: '#EBD5AD',
                    surface: '较柔和的带状结构',
                    atmosphere: '主要由氢和氦组成'
                },
                sizeScale: 7.0,
                orbitalSpeed: 0.03,
                rotationSpeed: 2.25,
                description: '以其壮观的环系而闻名，是太阳系中最美观的行星之一。拥有62颗已知卫星。'
            },
            uranus: {
                name: '天王星',
                englishName: 'Uranus',
                orbitRadius: 19.191, // AU
                orbitalPeriod: 84.011, // 地球年
                rotationPeriod: -0.718, // 地球日 (逆行)
                diameter: 50724, // km
                closestDistance: 18.191, // AU
                farthestDistance: 20.191, // AU
                orbitalInclination: 0.773, // 度
                color: { r: 0.48, g: 0.80, b: 0.88 },
                visual: {
                    colorHex: '#7ACCE0',
                    surface: '光滑，无明显云带',
                    atmosphere: '主要由氢、氦和甲烷组成'
                },
                sizeScale: 4.0,
                orbitalSpeed: 0.01,
                rotationSpeed: -1.4,
                description: '被称为"冰巨星"，自转轴倾斜角度达97.77°，几乎是"躺着"绕太阳运行。'
            },
            neptune: {
                name: '海王星',
                englishName: 'Neptune',
                orbitRadius: 30.069, // AU
                orbitalPeriod: 164.790, // 地球年
                rotationPeriod: 0.671, // 地球日
                diameter: 49244, // km
                closestDistance: 29.069, // AU
                farthestDistance: 31.069, // AU
                orbitalInclination: 1.769, // 度
                color: { r: 0.28, g: 0.48, b: 0.88 },
                visual: {
                    colorHex: '#477AE0',
                    surface: '光滑，有大暗斑',
                    atmosphere: '主要由氢、氦和甲烷组成'
                },
                sizeScale: 3.9,
                orbitalSpeed: 0.006,
                rotationSpeed: 1.5,
                description: '太阳系最外层的行星，风速可达2100公里/小时，拥有14颗已知卫星。'
            }
        };

        this.sun = {
            name: '太阳',
            englishName: 'Sun',
            diameter: 1392700, // km
            color: { r: 1.0, g: 0.9, b: 0.6 },
            visual: {
                colorHex: '#FFE6B3',
                surface: '炽热的等离子体球',
                atmosphere: '日冕、太阳风'
            },
            description: '太阳系的中心恒星，为整个太阳系提供光和热。质量占太阳系总质量的99.86%。'
        };
    }

    getPlanet(planetName) {
        return this.planets[planetName];
    }

    getAllPlanets() {
        return this.planets;
    }

    getSun() {
        return this.sun;
    }

    // 获取行星的相对大小（用于3D渲染）
    getRelativeSize(planetName, baseSize = 10) {
        const planet = this.getPlanet(planetName);
        return planet.sizeScale * baseSize;
    }

    // 获取行星的轨道半径（用于3D渲染）
    getOrbitRadius(planetName, scale = 50) {
        const planet = this.getPlanet(planetName);
        return planet.orbitRadius * scale;
    }

    // 获取行星的轨道速度（用于动画）
    getOrbitalSpeed(planetName, baseSpeed = 0.01) {
        const planet = this.getPlanet(planetName);
        return baseSpeed * planet.orbitalSpeed;
    }

    // 获取行星的自转速度（用于动画）
    getRotationSpeed(planetName, baseSpeed = 0.01) {
        const planet = this.getPlanet(planetName);
        return baseSpeed * planet.rotationSpeed;
    }
}

// 创建全局实例
window.planetData = new PlanetData();