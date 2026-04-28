// 游戏常量
export const GAME_CONSTANTS = {
    // 画布尺寸
    CANVAS_WIDTH: 800,
    CANVAS_HEIGHT: 400,
    
    // 物理参数
    GRAVITY: 0.8,
    JUMP_FORCE: -15,
    PLAYER_SPEED: 5,
    MAX_FALL_SPEED: 15,
    
    // 角色尺寸
    PLAYER_WIDTH: 32,
    PLAYER_HEIGHT: 32,
    
    // 平台高度
    GROUND_HEIGHT: 50,
    
    // 金币参数
    COIN_WIDTH: 20,
    COIN_HEIGHT: 20,
    
    // 尖刺参数
    SPIKE_WIDTH: 30,
    SPIKE_HEIGHT: 20,
    
    // 移动平台参数
    PLATFORM_WIDTH: 100,
    PLATFORM_HEIGHT: 20,
    PLATFORM_SPEED: 2,
    
    // 关卡总数
    TOTAL_LEVELS: 6,
    
    // 皮肤配置
    SKINS: {
        default: {
            name: "经典方块",
            price: 0,
            color: "#00ff88",
            unlocked: true
        },
        fire: {
            name: "火焰方块",
            price: 100,
            color: "#ff4444",
            unlocked: false
        },
        ice: {
            name: "冰霜方块",
            price: 200,
            color: "#00aaff",
            unlocked: false
        }
    },
    
    // 颜色配置
    COLORS: {
        background: "#1a1a2e",
        ground: "#00ff88",
        coin: "#ffff00",
        spike: "#ff4444",
        platform: "#888888",
        finish: "#00ffff",
        player: "#00ff88"
    }
};
