// 工具函数
export class Utils {
    // 碰撞检测
    static rectCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    // 生成随机数
    static random(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    // 生成随机浮点数
    static randomFloat(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    // 限制数值范围
    static clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }
    
    // 线性插值
    static lerp(a, b, t) {
        return a + (b - a) * t;
    }
    
    // 距离计算
    static distance(x1, y1, x2, y2) {
        return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    }
    
    // 角度转弧度
    static degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    // 弧度转角度
    static radiansToDegrees(radians) {
        return radians * (180 / Math.PI);
    }
    
    // 像素风格绘制矩形
    static drawPixelRect(ctx, x, y, width, height, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.floor(x), Math.floor(y), width, height);
    }
    
    // 像素风格绘制圆形
    static drawPixelCircle(ctx, x, y, radius, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(Math.floor(x), Math.floor(y), radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 像素风格绘制文字
    static drawPixelText(ctx, text, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.font = `${size}px 'Press Start 2P', monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, Math.floor(x), Math.floor(y));
    }
    
    // 保存到本地存储
    static saveToLocalStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('保存到本地存储失败:', e);
        }
    }
    
    // 从本地存储读取
    static loadFromLocalStorage(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('从本地存储读取失败:', e);
            return defaultValue;
        }
    }
    
    // 生成唯一ID
    static generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
    
    // 数组洗牌
    static shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    // 深度克隆对象
    static deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }
}
