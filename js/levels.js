import { GAME_CONSTANTS } from './constants.js';

// 关卡数据配置
export const LEVELS = {
    1: {
        name: "新手入门",
        description: "学习基本操作，躲避简单陷阱",
        length: 2000,
        groundHeight: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT,
        platforms: [
            { x: 0, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT, width: 2000, height: GAME_CONSTANTS.GROUND_HEIGHT }
        ],
        movingPlatforms: [],
        spikes: [
            { x: 400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 }
        ],
        coins: [
            { x: 300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
        ],
        finish: { x: 1900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
        playerStart: { x: 100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
    },
    
    2: {
        name: "初步挑战",
        description: "更多陷阱，需要精准跳跃",
        length: 2500,
        groundHeight: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT,
        platforms: [
            { x: 0, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT, width: 2500, height: GAME_CONSTANTS.GROUND_HEIGHT }
        ],
        movingPlatforms: [],
        spikes: [
            { x: 300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 }
        ],
        coins: [
            { x: 200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 150 },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 150 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
        ],
        finish: { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
        playerStart: { x: 100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
    },
    
    3: {
        name: "跳跃大师",
        description: "出现固定平台，需要更高的跳跃技巧",
        length: 3000,
        groundHeight: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT,
        platforms: [
            { x: 0, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT, width: 3000, height: GAME_CONSTANTS.GROUND_HEIGHT },
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, width: 100, height: 20 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 120, height: 20 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 100, height: 20 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, width: 150, height: 20 },
            { x: 2200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 100, height: 20 }
        ],
        movingPlatforms: [],
        spikes: [
            { x: 400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 }
        ],
        coins: [
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 1020, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1950, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 2200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 2300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 }
        ],
        finish: { x: 2900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
        playerStart: { x: 100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
    },
    
    4: {
        name: "移动挑战",
        description: "移动平台出现，需要把握时机",
        length: 3500,
        groundHeight: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT,
        platforms: [
            { x: 0, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT, width: 3500, height: GAME_CONSTANTS.GROUND_HEIGHT },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 100, height: 20 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, width: 120, height: 20 },
            { x: 2800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 100, height: 20 }
        ],
        movingPlatforms: [
            { 
                x: 500, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, 
                width: 100, 
                height: 20, 
                moveRange: 100, 
                speed: 2, 
                direction: 'horizontal' 
            },
            { 
                x: 1200, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 80, 
                speed: 2, 
                direction: 'vertical' 
            },
            { 
                x: 2000, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 120, 
                height: 20, 
                moveRange: 120, 
                speed: 3, 
                direction: 'horizontal' 
            },
            { 
                x: 2500, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, 
                width: 100, 
                height: 20, 
                moveRange: 100, 
                speed: 2, 
                direction: 'vertical' 
            },
            { 
                x: 3000, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 100, 
                height: 20, 
                moveRange: 150, 
                speed: 3, 
                direction: 'horizontal' 
            }
        ],
        spikes: [
            { x: 300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 }
        ],
        coins: [
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 1280, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1920, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 2000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2120, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 2500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 2600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 2800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 3100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 }
        ],
        finish: { x: 3400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
        playerStart: { x: 100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
    },
    
    5: {
        name: "高级跑酷",
        description: "更多移动平台，更高难度",
        length: 4000,
        groundHeight: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT,
        platforms: [
            { x: 0, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT, width: 4000, height: GAME_CONSTANTS.GROUND_HEIGHT },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 80, height: 20 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, width: 100, height: 20 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 80, height: 20 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 100, height: 20 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, width: 80, height: 20 },
            { x: 3400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 100, height: 20 }
        ],
        movingPlatforms: [
            { 
                x: 400, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, 
                width: 100, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'horizontal' 
            },
            { 
                x: 800, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 100, 
                speed: 2, 
                direction: 'vertical' 
            },
            { 
                x: 1000, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 100, 
                height: 20, 
                moveRange: 120, 
                speed: 3, 
                direction: 'horizontal' 
            },
            { 
                x: 1400, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, 
                width: 80, 
                height: 20, 
                moveRange: 80, 
                speed: 2, 
                direction: 'vertical' 
            },
            { 
                x: 1600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 100, 
                height: 20, 
                moveRange: 150, 
                speed: 4, 
                direction: 'horizontal' 
            },
            { 
                x: 2000, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'vertical' 
            },
            { 
                x: 2200, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 100, 
                height: 20, 
                moveRange: 120, 
                speed: 3, 
                direction: 'horizontal' 
            },
            { 
                x: 2600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80, 
                width: 80, 
                height: 20, 
                moveRange: 80, 
                speed: 2, 
                direction: 'vertical' 
            },
            { 
                x: 2800, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 100, 
                height: 20, 
                moveRange: 150, 
                speed: 4, 
                direction: 'horizontal' 
            },
            { 
                x: 3200, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'vertical' 
            },
            { 
                x: 3600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 100, 
                height: 20, 
                moveRange: 120, 
                speed: 3, 
                direction: 'horizontal' 
            }
        ],
        spikes: [
            { x: 200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 }
        ],
        coins: [
            { x: 300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 680, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 880, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1480, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 1600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 1880, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 2000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 2080, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 2200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 2600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 2680, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 2800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 3080, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
            { x: 3200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 3280, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 3400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 3500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 3600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 3700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
        ],
        finish: { x: 3900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
        playerStart: { x: 100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
    },
    
    6: {
        name: "终极挑战",
        description: "最高难度，需要完美操作",
        length: 4500,
        groundHeight: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT,
        platforms: [
            { x: 0, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT, width: 4500, height: GAME_CONSTANTS.GROUND_HEIGHT },
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 80, height: 20 },
            { x: 1000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 100, height: 20 },
            { x: 1500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, width: 80, height: 20 },
            { x: 2000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 100, height: 20 },
            { x: 2500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 80, height: 20 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, width: 100, height: 20 },
            { x: 3500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, width: 80, height: 20 },
            { x: 4000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, width: 100, height: 20 }
        ],
        movingPlatforms: [
            { 
                x: 300, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 80, 
                height: 20, 
                moveRange: 120, 
                speed: 4, 
                direction: 'horizontal' 
            },
            { 
                x: 600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 60, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'vertical' 
            },
            { 
                x: 800, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 80, 
                height: 20, 
                moveRange: 150, 
                speed: 5, 
                direction: 'horizontal' 
            },
            { 
                x: 1100, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, 
                width: 60, 
                height: 20, 
                moveRange: 120, 
                speed: 4, 
                direction: 'vertical' 
            },
            { 
                x: 1300, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 180, 
                speed: 5, 
                direction: 'horizontal' 
            },
            { 
                x: 1600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 60, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'vertical' 
            },
            { 
                x: 1800, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, 
                width: 80, 
                height: 20, 
                moveRange: 150, 
                speed: 4, 
                direction: 'horizontal' 
            },
            { 
                x: 2100, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 60, 
                height: 20, 
                moveRange: 120, 
                speed: 4, 
                direction: 'vertical' 
            },
            { 
                x: 2300, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 80, 
                height: 20, 
                moveRange: 180, 
                speed: 5, 
                direction: 'horizontal' 
            },
            { 
                x: 2600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, 
                width: 60, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'vertical' 
            },
            { 
                x: 2800, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 150, 
                speed: 5, 
                direction: 'horizontal' 
            },
            { 
                x: 3100, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 60, 
                height: 20, 
                moveRange: 120, 
                speed: 4, 
                direction: 'vertical' 
            },
            { 
                x: 3300, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, 
                width: 80, 
                height: 20, 
                moveRange: 180, 
                speed: 5, 
                direction: 'horizontal' 
            },
            { 
                x: 3600, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 60, 
                height: 20, 
                moveRange: 100, 
                speed: 3, 
                direction: 'vertical' 
            },
            { 
                x: 3800, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100, 
                width: 80, 
                height: 20, 
                moveRange: 150, 
                speed: 4, 
                direction: 'horizontal' 
            },
            { 
                x: 4100, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140, 
                width: 60, 
                height: 20, 
                moveRange: 120, 
                speed: 4, 
                direction: 'vertical' 
            },
            { 
                x: 4300, 
                y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120, 
                width: 80, 
                height: 20, 
                moveRange: 150, 
                speed: 5, 
                direction: 'horizontal' 
            }
        ],
        spikes: [
            { x: 150, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 450, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 750, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1050, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1350, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1650, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 1950, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2250, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2550, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2700, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 2850, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3150, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3450, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3750, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 3900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 4050, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 4200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 },
            { x: 4350, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 20 }
        ],
        coins: [
            { x: 200, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 580, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 660, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 880, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 1160, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 1400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 1500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 1580, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 1660, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 1800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 1880, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 2100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 2160, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 2300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 2500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2580, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 2600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 2660, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 2800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 2900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 3000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 3100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 3100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 3160, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 3300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 3400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 3500, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 3600, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 3660, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 },
            { x: 3800, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 3900, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 },
            { x: 4000, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 4100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 180 },
            { x: 4160, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 140 },
            { x: 4300, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 160 },
            { x: 4400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 120 }
        ],
        finish: { x: 4400, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 80 },
        playerStart: { x: 100, y: GAME_CONSTANTS.CANVAS_HEIGHT - GAME_CONSTANTS.GROUND_HEIGHT - 100 }
    }
};

// 获取关卡数据
export function getLevelData(levelNumber) {
    return LEVELS[levelNumber] || LEVELS[1];
}

// 获取总关卡数
export function getTotalLevels() {
    return Object.keys(LEVELS).length;
}
