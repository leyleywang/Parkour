import { GAME_CONSTANTS } from './constants.js';
import { Utils } from './utils.js';

export class Player {
    constructor(x, y, skin = 'default') {
        this.x = x;
        this.y = y;
        this.width = GAME_CONSTANTS.PLAYER_WIDTH;
        this.height = GAME_CONSTANTS.PLAYER_HEIGHT;
        this.vx = 0;
        this.vy = 0;
        this.isJumping = false;
        this.isOnGround = false;
        this.wasOnGround = false;
        this.skin = skin;
        this.animationFrame = 0;
        this.animationTimer = 0;
        this.gravity = GAME_CONSTANTS.GRAVITY;
        this.jumpForce = GAME_CONSTANTS.JUMP_FORCE;
        this.speed = GAME_CONSTANTS.PLAYER_SPEED;
        this.maxFallSpeed = GAME_CONSTANTS.MAX_FALL_SPEED;
        
        // 跳跃手感优化参数
        this.coyoteTime = 0.15;
        this.coyoteTimeCounter = 0;
        this.jumpBufferTime = 0.15;
        this.jumpBufferCounter = 0;
        this.jumpInputPressed = false;
        this.jumpInputReleased = false;
        this.variableJumpMultiplier = 0.5;
        this.isVariableJumpActive = false;
    }
    
    // 更新角色
    update(deltaTime, platforms) {
        // 保存上一帧的地面状态
        this.wasOnGround = this.isOnGround;
        
        // 自动向右移动
        this.vx = this.speed;
        
        // 更新Coyote Time计数器
        if (this.isOnGround) {
            this.coyoteTimeCounter = this.coyoteTime;
        } else {
            this.coyoteTimeCounter -= deltaTime || 0.016;
        }
        
        // 更新跳跃缓冲计数器
        if (this.jumpInputPressed) {
            this.jumpBufferCounter = this.jumpBufferTime;
            this.jumpInputPressed = false;
        } else {
            this.jumpBufferCounter -= deltaTime || 0.016;
        }
        
        // 检查是否可以跳跃（使用Coyote Time和跳跃缓冲）
        if (this.jumpBufferCounter > 0 && this.coyoteTimeCounter > 0 && !this.isJumping) {
            this.executeJump();
            this.jumpBufferCounter = 0;
        }
        
        // 可变跳跃高度：松开跳跃键时减少上升速度
        if (this.isVariableJumpActive && this.jumpInputReleased && this.vy < 0) {
            this.vy *= this.variableJumpMultiplier;
            this.isVariableJumpActive = false;
            this.jumpInputReleased = false;
        }
        
        // 应用重力
        this.vy += this.gravity;
        this.vy = Math.min(this.vy, this.maxFallSpeed);
        
        // 更新位置
        this.x += this.vx;
        this.y += this.vy;
        
        // 平台碰撞检测
        this.isOnGround = false;
        for (const platform of platforms) {
            if (this.checkPlatformCollision(platform)) {
                this.isOnGround = true;
                break;
            }
        }
        
        // 刚落地时重置跳跃状态
        if (this.isOnGround && !this.wasOnGround) {
            this.isJumping = false;
            this.isVariableJumpActive = false;
        }
        
        // 更新动画
        this.updateAnimation();
    }
    
    // 检查平台碰撞
    checkPlatformCollision(platform) {
        // 简化的平台碰撞检测
        const playerRect = {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
        
        const platformRect = {
            x: platform.x,
            y: platform.y,
            width: platform.width,
            height: platform.height
        };
        
        // 只有从上方落下时才考虑碰撞
        if (Utils.rectCollision(playerRect, platformRect)) {
            // 检查是否从上方落下
            if (this.vy > 0 && (this.y + this.height - this.vy) <= platform.y) {
                this.y = platform.y - this.height;
                this.vy = 0;
                this.isJumping = false;
                return true;
            }
        }
        
        return false;
    }
    
    // 跳跃按下
    jumpPress() {
        this.jumpInputPressed = true;
        this.jumpInputReleased = false;
    }
    
    // 跳跃松开
    jumpRelease() {
        this.jumpInputReleased = true;
    }
    
    // 执行跳跃
    executeJump() {
        this.vy = this.jumpForce;
        this.isJumping = true;
        this.isVariableJumpActive = true;
        this.coyoteTimeCounter = 0;
    }
    
    // 旧的跳跃方法（向后兼容）
    jump() {
        this.jumpPress();
    }
    
    // 更新动画
    updateAnimation() {
        this.animationTimer++;
        if (this.animationTimer >= 8) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 4;
        }
    }
    
    // 绘制角色
    draw(ctx) {
        const skinColor = GAME_CONSTANTS.SKINS[this.skin]?.color || GAME_CONSTANTS.COLORS.player;
        
        // 绘制角色主体（像素风格）
        ctx.fillStyle = skinColor;
        ctx.fillRect(Math.floor(this.x), Math.floor(this.y), this.width, this.height);
        
        // 绘制眼睛
        ctx.fillStyle = '#000000';
        ctx.fillRect(Math.floor(this.x + 8), Math.floor(this.y + 8), 6, 6);
        ctx.fillRect(Math.floor(this.x + 18), Math.floor(this.y + 8), 6, 6);
        
        // 绘制瞳孔
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.floor(this.x + 10), Math.floor(this.y + 10), 2, 2);
        ctx.fillRect(Math.floor(this.x + 20), Math.floor(this.y + 10), 2, 2);
        
        // 绘制跑步动画
        if (this.isOnGround) {
            // 地面上的跑步效果
            const legOffset = Math.sin(this.animationFrame * Math.PI / 2) * 2;
            ctx.fillStyle = skinColor;
            ctx.fillRect(Math.floor(this.x + 4), Math.floor(this.y + this.height - 4 + legOffset), 8, 4);
            ctx.fillRect(Math.floor(this.x + 20), Math.floor(this.y + this.height - 4 - legOffset), 8, 4);
        } else {
            // 跳跃中的姿势
            ctx.fillStyle = skinColor;
            ctx.fillRect(Math.floor(this.x + 4), Math.floor(this.y + this.height - 4), 8, 4);
            ctx.fillRect(Math.floor(this.x + 20), Math.floor(this.y + this.height - 4), 8, 4);
        }
        
        // 绘制阴影
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(Math.floor(this.x + 2), Math.floor(this.y + this.height), this.width - 4, 4);
    }
    
    // 重置角色
    reset(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.isJumping = false;
        this.isOnGround = false;
        this.animationFrame = 0;
        this.animationTimer = 0;
    }
    
    // 设置皮肤
    setSkin(skin) {
        if (GAME_CONSTANTS.SKINS[skin]) {
            this.skin = skin;
        }
    }
    
    // 获取碰撞矩形
    getCollisionRect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}
