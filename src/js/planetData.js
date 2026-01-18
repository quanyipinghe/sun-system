// 太阳系行星数据模块
class PlanetData {
    constructor() {
        this.baseSpeedMultiplier = 0.001; // Further reduced to 0.1x of previous

        this.planets = {
            mercury: {
                name: '水星',
                englishName: 'Mercury',
                orbitRadius: 0.387,
                orbitalPeriod: 0.241,
                rotationPeriod: 58.646,
                diameter: 4879,
                orbitalInclination: 7.005,
                color: { r: 0.55, g: 0.52, b: 0.50 },
                visual: {
                    colorHex: '#8C8480',
                    textureType: 'rocky',
                    atmosphereColor: null
                },
                sizeScale: 1.0,
                orbitalSpeed: 4.1,
                rotationSpeed: 0.017,
                description: '距离太阳最近的行星，表面温度变化极大。'
            },
            venus: {
                name: '金星',
                englishName: 'Venus',
                orbitRadius: 0.723,
                orbitalPeriod: 0.615,
                rotationPeriod: -243.018,
                diameter: 12104,
                orbitalInclination: 3.395,
                color: { r: 0.90, g: 0.76, b: 0.55 },
                visual: {
                    colorHex: '#E5C28C',
                    textureType: 'atmosphere',
                    atmosphereColor: { r: 0.8, g: 0.6, b: 0.2 }
                },
                sizeScale: 2.5,
                orbitalSpeed: 1.6,
                rotationSpeed: -0.004,
                description: '拥有太阳系中最稠密的大气层，温室效应显著。'
            },
            earth: {
                name: '地球',
                englishName: 'Earth',
                orbitRadius: 1.000,
                orbitalPeriod: 1.000,
                rotationPeriod: 1.000,
                diameter: 12742,
                orbitalInclination: 0.000,
                color: { r: 0.25, g: 0.45, b: 0.85 },
                visual: {
                    colorHex: '#4073D9',
                    textureType: 'earth',
                    atmosphereColor: { r: 0.4, g: 0.6, b: 1.0 }
                },
                sizeScale: 2.6,
                orbitalSpeed: 1.0,
                rotationSpeed: 1.0,
                description: '我们的家园，拥有液态水和适宜的大气层。',
                satellites: [
                    {
                        name: '月球',
                        englishName: 'Moon',
                        sizeScale: 0.27, // 相对地球
                        orbitRadius: 0.15, // 相对地球距离 (缩放后)
                        orbitSpeed: 12, // 相对绕地速度
                        color: { r: 0.8, g: 0.8, b: 0.8 },
                        description: '地球的天然卫星'
                    }
                ]
            },
            mars: {
                name: '火星',
                englishName: 'Mars',
                orbitRadius: 1.524,
                orbitalPeriod: 1.881,
                rotationPeriod: 1.026,
                diameter: 6779,
                orbitalInclination: 1.850,
                color: { r: 0.78, g: 0.35, b: 0.22 },
                visual: {
                    colorHex: '#C75938',
                    textureType: 'rocky',
                    atmosphereColor: { r: 0.9, g: 0.4, b: 0.2 }
                },
                sizeScale: 1.4,
                orbitalSpeed: 0.53,
                rotationSpeed: 0.97,
                description: '红色星球，拥有太阳系最大的火山。'
            },
            jupiter: {
                name: '木星',
                englishName: 'Jupiter',
                orbitRadius: 5.203,
                orbitalPeriod: 11.862,
                rotationPeriod: 0.414,
                diameter: 139820,
                orbitalInclination: 1.305,
                color: { r: 0.82, g: 0.65, b: 0.48 },
                visual: {
                    colorHex: '#D1A67A',
                    textureType: 'gas_giant_1',
                    atmosphereColor: null
                },
                sizeScale: 8.0,
                orbitalSpeed: 0.08,
                rotationSpeed: 2.4,
                description: '太阳系最大的行星，拥有大红斑风暴。'
            },
            saturn: {
                name: '土星',
                englishName: 'Saturn',
                orbitRadius: 9.537,
                orbitalPeriod: 29.457,
                rotationPeriod: 0.444,
                diameter: 116460,
                orbitalInclination: 2.485,
                color: { r: 0.92, g: 0.84, b: 0.68 },
                visual: {
                    colorHex: '#EBD5AD',
                    textureType: 'gas_giant_2',
                    atmosphereColor: null
                },
                rings: {
                    innerRadius: 1.2, // relative to planet radius
                    outerRadius: 2.3,
                    color: { r: 0.8, g: 0.7, b: 0.5 },
                    opacity: 0.8
                },
                sizeScale: 7.0,
                orbitalSpeed: 0.03,
                rotationSpeed: 2.25,
                description: '以其壮观的环系而闻名，太阳系最美的行星。'
            },
            uranus: {
                name: '天王星',
                englishName: 'Uranus',
                orbitRadius: 19.191,
                orbitalPeriod: 84.011,
                rotationPeriod: -0.718,
                diameter: 50724,
                orbitalInclination: 0.773,
                color: { r: 0.48, g: 0.80, b: 0.88 },
                visual: {
                    colorHex: '#7ACCE0',
                    textureType: 'ice_giant',
                    atmosphereColor: { r: 0.5, g: 0.8, b: 0.9 }
                },
                sizeScale: 4.0,
                orbitalSpeed: 0.01,
                rotationSpeed: -1.4,
                description: '躺着运行的冰巨星。'
            },
            neptune: {
                name: '海王星',
                englishName: 'Neptune',
                orbitRadius: 30.069,
                orbitalPeriod: 164.790,
                rotationPeriod: 0.671,
                diameter: 49244,
                orbitalInclination: 1.769,
                color: { r: 0.28, g: 0.48, b: 0.88 },
                visual: {
                    colorHex: '#477AE0',
                    textureType: 'ice_giant_dark',
                    atmosphereColor: { r: 0.3, g: 0.5, b: 0.9 }
                },
                sizeScale: 3.9,
                orbitalSpeed: 0.006,
                rotationSpeed: 1.5,
                description: '太阳系最外层的行星，风速极快。'
            }
        };

        this.sun = {
            name: '太阳',
            englishName: 'Sun',
            diameter: 1392700,
            visual: {
                colorHex: '#FDB813',
                surface: '炽热等离子体'
            },
            description: '太阳系的中心恒星。'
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

    getRelativeSize(planetName, baseSize = 6) { // Reduced from 8 to 6 to reduce clutter
        return this.planets[planetName].sizeScale * baseSize;
    }

    getOrbitRadius(planetName, scale = 120) { // Increased from 80 to 120 to fix overlapping
        return this.planets[planetName].orbitRadius * scale;
    }

    getOrbitalSpeed(planetName) {
        // 应用全局降速系数
        return this.planets[planetName].orbitalSpeed * this.baseSpeedMultiplier;
    }

    getRotationSpeed(planetName) {
        // 应用全局降速系数
        return this.planets[planetName].rotationSpeed * this.baseSpeedMultiplier;
    }
}

window.planetData = new PlanetData();
