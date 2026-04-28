import { GAME_CONSTANTS } from './constants.js';
import { Utils } from './utils.js';

// 金币类
export class Coin {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = GAME_CONSTANTS.COIN_WIDTH;
        this.height = GAME_CONSTANTS.COIN_HEIGHT;
        this.collected = false;
        this.animationFrame = 0;
        this.animationTimer = 0;
        this.rotationAngle = 0;
    }
    
    update() {
        // 动画更新
        this.animationTimer++;
        if (this.animationTimer >= 5) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 8;
            this.rotationAngle += Math.PI / 8;
        }
    }
    
    draw(ctx) {
        if (this.collected) return;
        
        const scale = Math.cos(this.rotationAngle);
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        const scaledWidth = this.width * Math.abs(scale);
        
        // 绘制金币主体
        ctx.fillStyle = GAME_CONSTANTS.COLORS.coin;
        ctx.fillRect(
            Math.floor(centerX - scaledWidth / 2),
            Math.floor(this.y),
            scaledWidth,
            this.height
        );
        
        // 绘制金币内圈
        if (Math.abs(scale) > 0.3) {
            ctx.fillStyle = '#ffcc00';
            ctx.fillRect(
                Math.floor(centerX - scaledWidth / 2 + 2),
                Math.floor(this.y + 2),
                scaledWidth - 4,
                this.height - 4
            );
            
            // 绘制金币中心符号
            ctx.fillStyle = GAME_CONSTANTS.COLORS.coin;
            ctx.fillRect(
                Math.floor(centerX - scaledWidth / 2 + 5),
                Math.floor(this.y + 5),
                scaledWidth - 10,
                this.height - 10
            );
        }
        
        // 绘制阴影
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(
            Math.floor(centerX - scaledWidth / 2 + 2),
            Math.floor(this.y + this.height),
            scaledWidth - 4,
            4
        );
    }
    
    collect() {
        this.collected = true;
    }
    
    reset() {
        this.collected = false;
        this.animationFrame = 0;
        this.animationTimer = 0;
        this.rotationAngle = 0;
    }
    
    getCollisionRect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}

// 尖刺类
export class Spike {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = GAME_CONSTANTS.SPIKE_WIDTH;
        this.height = GAME_CONSTANTS.SPIKE_HEIGHT;
    }
    
    draw(ctx) {
        // 绘制尖刺（三角形）
        ctx.fillStyle = GAME_CONSTANTS.COLORS.spike;
        
        // 主尖刺
        ctx.beginPath();
        ctx.moveTo(Math.floor(this.x), Math.floor(this.y + this.height));
        ctx.lineTo(Math.floor(this.x + this.width / 2), Math.floor(this.y));
        ctx.lineTo(Math.floor(this.x + this.width), Math.floor(this.y + this.height));
        ctx.closePath();
        ctx.fill();
        
        // 绘制高光
        ctx.fillStyle = '#ff6666';
        ctx.beginPath();
        ctx.moveTo(Math.floor(this.x + 5), Math.floor(this.y + this.height - 2));
        ctx.lineTo(Math.floor(this.x + this.width / 2), Math.floor(this.y + 5));
        ctx.lineTo(Math.floor(this.x + this.width / 2 + 2), Math.floor(this.y + this.height - 2));
        ctx.closePath();
        ctx.fill();
    }
    
    getCollisionRect() {
        return {
            x: this.x + 5,
            y: this.y + 5,
            width: this.width - 10,
            height: this.height - 5
        };
    }
}

// 移动平台类
export class MovingPlatform {
    constructor(x, y, width, height, moveRange, speed, direction = 'horizontal') {
        this.x = x;
        this.y = y;
        this.width = width || GAME_CONSTANTS.PLATFORM_WIDTH;
        this.height = height || GAME_CONSTANTS.PLATFORM_HEIGHT;
        this.startX = x;
        this.startY = y;
        this.moveRange = moveRange || 100;
        this.speed = speed || GAME_CONSTANTS.PLATFORM_SPEED;
        this.direction = direction; // 'horizontal' 或 'vertical'
        this.currentDirection = 1;
        this.animationFrame = 0;
        this.animationTimer = 0;
    }
    
    update() {
        // 更新位置
        if (this.direction === 'horizontal') {
            this.x += this.speed * this.currentDirection;
            if (this.x > this.startX + this.moveRange || this.x < this.startX - this.moveRange) {
                this.currentDirection *= -1;
            }
        } else if (this.direction === 'vertical') {
            this.y += this.speed * this.currentDirection;
            if (this.y > this.startY + this.moveRange || this.y < this.startY - this.moveRange) {
                this.currentDirection *= -1;
            }
        }
        
        // 动画更新
        this.animationTimer++;
        if (this.animationTimer >= 10) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 4;
        }
    }
    
    draw(ctx) {
        // 绘制移动平台
        ctx.fillStyle = GAME_CONSTANTS.COLORS.platform;
        ctx.fillRect(Math.floor(this.x), Math.floor(this.y), this.width, this.height);
        
        // 绘制平台边框
        ctx.strokeStyle = '#aaaaaa';
        ctx.lineWidth = 2;
        ctx.strokeRect(Math.floor(this.x), Math.floor(this.y), this.width, this.height);
        
        // 绘制平台纹理
        ctx.fillStyle = '#999999';
        const stripeWidth = 20;
        for (let i = 0; i < this.width; i += stripeWidth) {
            if ((i / stripeWidth) % 2 === this.animationFrame % 2) {
                ctx.fillRect(
                    Math.floor(this.x + i + 2),
                    Math.floor(this.y + 2),
                    stripeWidth - 4,
                    this.height - 4
                );
            }
        }
        
        // 绘制移动方向指示器
        ctx.fillStyle = '#00ffff';
        if (this.direction === 'horizontal') {
            const arrowX = this.x + this.width / 2;
            const arrowY = this.y + this.height / 2;
            
            // 左箭头
            ctx.fillRect(Math.floor(arrowX - 15), Math.floor(arrowY - 2), 6, 4);
            ctx.fillRect(Math.floor(arrowX - 17), Math.floor(arrowY - 4), 4, 8);
            
            // 右箭头
            ctx.fillRect(Math.floor(arrowX + 9), Math.floor(arrowY - 2), 6, 4);
            ctx.fillRect(Math.floor(arrowX + 13), Math.floor(arrowY - 4), 4, 8);
        } else {
            const arrowX = this.x + this.width / 2;
            const arrowY = this.y + this.height / 2;
            
            // 上箭头
            ctx.fillRect(Math.floor(arrowX - 2), Math.floor(arrowY - 15), 4, 6);
            ctx.fillRect(Math.floor(arrowX - 4), Math.floor(arrowY - 17), 8, 4);
            
            // 下箭头
            ctx.fillRect(Math.floor(arrowX - 2), Math.floor(arrowY + 9), 4, 6);
            ctx.fillRect(Math.floor(arrowX - 4), Math.floor(arrowY + 13), 8, 4);
        }
    }
    
    getCollisionRect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
    
    getVelocity() {
        if (this.direction === 'horizontal') {
            return {
                vx: this.speed * this.currentDirection,
                vy: 0
            };
        } else {
            return {
                vx: 0,
                vy: this.speed * this.currentDirection
            };
        }
    }
}

// 终点类
export class Finish {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 80;
        this.animationFrame = 0;
        this.animationTimer = 0;
        this.glowIntensity = 0;
    }
    
    update() {
        this.animationTimer++;
        if (this.animationTimer >= 8) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 4;
        }
        
        // 光效动画
        this.glowIntensity = 0.5 + Math.sin(Date.now() * 0.005) * 0.3;
    }
    
    draw(ctx) {
        // 绘制终点旗帜背景
        ctx.fillStyle = `rgba(0, 255, 255, ${this.glowIntensity})`;
        ctx.fillRect(
            Math.floor(this.x - 5),
            Math.floor(this.y - 5),
            this.width + 10,
            this.height + 10
        );
        
        // 绘制旗杆
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.floor(this.x + 5), Math.floor(this.y), 4, this.height);
        
        // 绘制旗帜
        const flagWave = Math.sin(this.animationFrame * Math.PI / 2) * 3;
        ctx.fillStyle = GAME_CONSTANTS.COLORS.finish;
        ctx.beginPath();
        ctx.moveTo(Math.floor(this.x + 9), Math.floor(this.y + 10));
        ctx.lineTo(Math.floor(this.x + 40 + flagWave), Math.floor(this.y + 20));
        ctx.lineTo(Math.floor(this.x + 9), Math.floor(this.y + 30));
        ctx.closePath();
        ctx.fill();
        
        // 绘制旗帜上的星星
        ctx.fillStyle = '#ffff00';
        const starX = this.x + 25 + flagWave / 2;
        const starY = this.y + 20;
        ctx.fillRect(Math.floor(starX - 3), Math.floor(starY - 6), 6, 12);
        ctx.fillRect(Math.floor(starX - 6), Math.floor(starY - 3), 12, 6);
        
        // 绘制终点文字
        ctx.fillStyle = GAME_CONSTANTS.COLORS.finish;
        ctx.font = '12px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('终点', Math.floor(this.x + this.width / 2), Math.floor(this.y + this.height + 20));
    }
    
    getCollisionRect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}
