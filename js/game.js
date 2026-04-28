import { GAME_CONSTANTS } from './constants.js';
import { Utils } from './utils.js';
import { Player } from './player.js';
import { Coin, Spike, MovingPlatform, Finish } from './objects.js';
import { getLevelData, getTotalLevels } from './levels.js';

// 游戏状态枚举
const GameState = {
    MENU: 'menu',
    PLAYING: 'playing',
    GAME_OVER: 'gameOver',
    LEVEL_COMPLETE: 'levelComplete',
    SKIN_SHOP: 'skinShop',
    LEVEL_SELECT: 'levelSelect'
};

// 游戏主类
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = GAME_CONSTANTS.CANVAS_WIDTH;
        this.canvas.height = GAME_CONSTANTS.CANVAS_HEIGHT;
        
        this.state = GameState.MENU;
        this.currentLevel = 1;
        this.totalCoins = 0;
        this.levelCoins = 0;
        this.currentSkin = 'default';
        this.unlockedSkins = ['default'];
        
        this.unlockedLevels = [1];
        
        this.player = null;
        this.platforms = [];
        this.movingPlatforms = [];
        this.spikes = [];
        this.coins = [];
        this.finish = null;
        
        this.camera = { x: 0, y: 0 };
        this.keys = {};
        
        this.lastTime = 0;
        this.animationId = null;
        
        this.init();
    }
    
    // 初始化游戏
    init() {
        this.loadGameData();
        this.setupEventListeners();
        this.updateUI();
        this.gameLoop(0);
    }
    
    // 加载游戏数据
    loadGameData() {
        // 从本地存储加载数据
        const savedTotalCoins = Utils.loadFromLocalStorage('totalCoins', 0);
        const savedUnlockedSkins = Utils.loadFromLocalStorage('unlockedSkins', ['default']);
        const savedCurrentSkin = Utils.loadFromLocalStorage('currentSkin', 'default');
        const savedUnlockedLevels = Utils.loadFromLocalStorage('unlockedLevels', [1]);
        
        this.totalCoins = savedTotalCoins;
        this.unlockedSkins = savedUnlockedSkins;
        this.currentSkin = savedCurrentSkin;
        this.unlockedLevels = savedUnlockedLevels;
    }
    
    // 保存游戏数据
    saveGameData() {
        Utils.saveToLocalStorage('totalCoins', this.totalCoins);
        Utils.saveToLocalStorage('unlockedSkins', this.unlockedSkins);
        Utils.saveToLocalStorage('currentSkin', this.currentSkin);
        Utils.saveToLocalStorage('unlockedLevels', this.unlockedLevels);
    }
    
    // 解锁下一关
    unlockNextLevel() {
        const nextLevel = this.currentLevel + 1;
        if (nextLevel <= getTotalLevels() && !this.unlockedLevels.includes(nextLevel)) {
            this.unlockedLevels.push(nextLevel);
            this.saveGameData();
        }
    }
    
    // 检查关卡是否已解锁
    isLevelUnlocked(level) {
        return this.unlockedLevels.includes(level);
    }
    
    // 设置事件监听
    setupEventListeners() {
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            
            // 空格键跳跃按下
            if (e.code === 'Space' && this.state === GameState.PLAYING && this.player) {
                e.preventDefault();
                if (!this.keys['SpacePressed']) {
                    this.keys['SpacePressed'] = true;
                    this.player.jumpPress();
                }
            }
            
            // R键快速重启
            if (e.code === 'KeyR' && (this.state === GameState.PLAYING || this.state === GameState.GAME_OVER)) {
                this.restartLevel();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
            
            // 空格键跳跃松开
            if (e.code === 'Space' && this.state === GameState.PLAYING && this.player) {
                this.keys['SpacePressed'] = false;
                this.player.jumpRelease();
            }
        });
        
        // 按钮事件
        this.setupMenuButtons();
    }
    
    // 设置菜单按钮
    setupMenuButtons() {
        // 主菜单按钮
        document.getElementById('startButton').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('skinButton').addEventListener('click', () => {
            this.openSkinShop();
        });
        
        document.getElementById('levelSelectButton').addEventListener('click', () => {
            this.openLevelSelect();
        });
        
        // 关卡选择按钮
        document.getElementById('backFromLevel').addEventListener('click', () => {
            this.closeLevelSelect();
        });
        
        document.querySelectorAll('.level-button').forEach(button => {
            button.addEventListener('click', () => {
                const level = parseInt(button.dataset.level);
                this.selectLevel(level);
            });
        });
        
        // 皮肤商店按钮
        document.getElementById('backFromSkin').addEventListener('click', () => {
            this.closeSkinShop();
        });
        
        document.querySelectorAll('.skin-button').forEach(button => {
            button.addEventListener('click', () => {
                const skin = button.dataset.skin;
                this.handleSkinSelection(skin, button);
            });
        });
        
        // 游戏结束按钮
        document.getElementById('restartButton').addEventListener('click', () => {
            this.restartLevel();
        });
        
        document.getElementById('menuButton').addEventListener('click', () => {
            this.returnToMenu();
        });
        
        // 关卡完成按钮
        document.getElementById('nextLevelButton').addEventListener('click', () => {
            this.nextLevel();
        });
        
        document.getElementById('levelCompleteMenuButton').addEventListener('click', () => {
            this.returnToMenu();
        });
    }
    
    // 初始化关卡
    initLevel(levelNumber) {
        const levelData = getLevelData(levelNumber);
        
        // 清空游戏对象
        this.platforms = [];
        this.movingPlatforms = [];
        this.spikes = [];
        this.coins = [];
        
        // 创建角色
        this.player = new Player(
            levelData.playerStart.x,
            levelData.playerStart.y,
            this.currentSkin
        );
        
        // 创建平台
        for (const platformData of levelData.platforms) {
            this.platforms.push({
                x: platformData.x,
                y: platformData.y,
                width: platformData.width,
                height: platformData.height
            });
        }
        
        // 创建移动平台
        for (const mpData of levelData.movingPlatforms) {
            this.movingPlatforms.push(new MovingPlatform(
                mpData.x,
                mpData.y,
                mpData.width,
                mpData.height,
                mpData.moveRange,
                mpData.speed,
                mpData.direction
            ));
        }
        
        // 创建尖刺
        for (const spikeData of levelData.spikes) {
            this.spikes.push(new Spike(spikeData.x, spikeData.y));
        }
        
        // 创建金币
        for (const coinData of levelData.coins) {
            this.coins.push(new Coin(coinData.x, coinData.y));
        }
        
        // 创建终点
        this.finish = new Finish(levelData.finish.x, levelData.finish.y);
        
        // 重置关卡金币
        this.levelCoins = 0;
        
        // 重置相机
        this.camera = { x: 0, y: 0 };
        
        // 更新UI
        this.updateUI();
    }
    
    // 开始游戏
    startGame() {
        this.currentLevel = 1;
        this.initLevel(this.currentLevel);
        this.state = GameState.PLAYING;
        this.hideAllMenus();
    }
    
    // 选择关卡
    selectLevel(level) {
        if (level >= 1 && level <= getTotalLevels() && this.isLevelUnlocked(level)) {
            this.currentLevel = level;
            this.initLevel(this.currentLevel);
            this.state = GameState.PLAYING;
            this.hideAllMenus();
        }
    }
    
    // 更新关卡选择界面UI
    updateLevelSelectUI() {
        document.querySelectorAll('.level-button').forEach(button => {
            const level = parseInt(button.dataset.level);
            if (this.isLevelUnlocked(level)) {
                button.classList.remove('locked');
            } else {
                button.classList.add('locked');
            }
        });
    }
    
    // 下一关
    nextLevel() {
        if (this.currentLevel < getTotalLevels()) {
            this.currentLevel++;
            this.initLevel(this.currentLevel);
            this.state = GameState.PLAYING;
            this.hideAllMenus();
        } else {
            this.returnToMenu();
        }
    }
    
    // 重新开始关卡
    restartLevel() {
        this.initLevel(this.currentLevel);
        this.state = GameState.PLAYING;
        this.hideAllMenus();
    }
    
    // 返回主菜单
    returnToMenu() {
        this.state = GameState.MENU;
        this.hideAllMenus();
        document.getElementById('mainMenu').classList.remove('hidden');
    }
    
    // 打开皮肤商店
    openSkinShop() {
        this.state = GameState.SKIN_SHOP;
        this.hideAllMenus();
        document.getElementById('skinShop').classList.remove('hidden');
        this.updateSkinShopUI();
    }
    
    // 关闭皮肤商店
    closeSkinShop() {
        this.state = GameState.MENU;
        this.hideAllMenus();
        document.getElementById('mainMenu').classList.remove('hidden');
    }
    
    // 打开关卡选择
    openLevelSelect() {
        this.state = GameState.LEVEL_SELECT;
        this.hideAllMenus();
        document.getElementById('levelSelect').classList.remove('hidden');
        this.updateLevelSelectUI();
    }
    
    // 关闭关卡选择
    closeLevelSelect() {
        this.state = GameState.MENU;
        this.hideAllMenus();
        document.getElementById('mainMenu').classList.remove('hidden');
    }
    
    // 隐藏所有菜单
    hideAllMenus() {
        document.querySelectorAll('.menu').forEach(menu => {
            menu.classList.add('hidden');
        });
    }
    
    // 处理皮肤选择
    handleSkinSelection(skin, button) {
        const skinConfig = GAME_CONSTANTS.SKINS[skin];
        if (!skinConfig) return;
        
        // 检查是否已解锁
        if (this.unlockedSkins.includes(skin)) {
            // 切换皮肤
            this.currentSkin = skin;
            this.saveGameData();
            this.updateSkinShopUI();
        } else {
            // 尝试解锁
            if (this.totalCoins >= skinConfig.price) {
                this.totalCoins -= skinConfig.price;
                this.unlockedSkins.push(skin);
                this.currentSkin = skin;
                this.saveGameData();
                this.updateSkinShopUI();
                this.updateUI();
            } else {
                alert(`金币不足！需要 ${skinConfig.price} 金币才能解锁此皮肤。`);
            }
        }
    }
    
    // 更新皮肤商店UI
    updateSkinShopUI() {
        document.getElementById('totalCoinsText').textContent = this.totalCoins;
        
        document.querySelectorAll('.skin-button').forEach(button => {
            const skin = button.dataset.skin;
            const skinConfig = GAME_CONSTANTS.SKINS[skin];
            
            if (this.unlockedSkins.includes(skin)) {
                if (skin === this.currentSkin) {
                    button.textContent = '已选择';
                    button.classList.add('selected');
                } else {
                    button.textContent = '选择';
                    button.classList.remove('selected');
                }
            } else {
                button.textContent = `解锁 (${skinConfig.price}金币)`;
                button.classList.remove('selected');
            }
        });
    }
    
    // 更新游戏UI
    updateUI() {
        document.getElementById('levelText').textContent = this.currentLevel;
        document.getElementById('coinsText').textContent = this.levelCoins;
        document.getElementById('scoreText').textContent = this.totalCoins;
    }
    
    // 游戏主循环
    gameLoop(currentTime) {
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        // 清除画布
        this.ctx.fillStyle = GAME_CONSTANTS.COLORS.background;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 根据状态处理
        switch (this.state) {
            case GameState.PLAYING:
                this.update(deltaTime);
                this.render();
                break;
                
            case GameState.MENU:
            case GameState.GAME_OVER:
            case GameState.LEVEL_COMPLETE:
            case GameState.SKIN_SHOP:
            case GameState.LEVEL_SELECT:
                // 渲染背景效果
                this.renderBackground();
                break;
        }
        
        // 继续循环
        this.animationId = requestAnimationFrame((time) => this.gameLoop(time));
    }
    
    // 更新游戏逻辑
    update(deltaTime) {
        if (!this.player) return;
        
        // 更新移动平台
        for (const platform of this.movingPlatforms) {
            platform.update();
        }
        
        // 合并所有平台
        const allPlatforms = [...this.platforms];
        for (const mp of this.movingPlatforms) {
            allPlatforms.push({
                x: mp.x,
                y: mp.y,
                width: mp.width,
                height: mp.height
            });
        }
        
        // 更新角色
        this.player.update(deltaTime, allPlatforms);
        
        // 更新金币
        for (const coin of this.coins) {
            coin.update();
        }
        
        // 更新终点
        if (this.finish) {
            this.finish.update();
        }
        
        // 更新相机
        this.updateCamera();
        
        // 检测碰撞
        this.checkCollisions();
    }
    
    // 更新相机
    updateCamera() {
        if (!this.player) return;
        
        // 让相机跟随角色
        const targetX = this.player.x - this.canvas.width / 3;
        this.camera.x = Math.max(0, targetX);
    }
    
    // 检测碰撞
    checkCollisions() {
        if (!this.player) return;
        
        const playerRect = this.player.getCollisionRect();
        
        // 检测金币碰撞
        for (const coin of this.coins) {
            if (!coin.collected) {
                const coinRect = coin.getCollisionRect();
                if (Utils.rectCollision(playerRect, coinRect)) {
                    coin.collect();
                    this.levelCoins++;
                    this.totalCoins++;
                    this.saveGameData();
                    this.updateUI();
                }
            }
        }
        
        // 检测尖刺碰撞
        for (const spike of this.spikes) {
            const spikeRect = spike.getCollisionRect();
            if (Utils.rectCollision(playerRect, spikeRect)) {
                this.gameOver();
                return;
            }
        }
        
        // 检测落地（掉到屏幕外）
        if (this.player.y > this.canvas.height + 100) {
            this.gameOver();
            return;
        }
        
        // 检测终点碰撞
        if (this.finish) {
            const finishRect = this.finish.getCollisionRect();
            if (Utils.rectCollision(playerRect, finishRect)) {
                this.levelComplete();
                return;
            }
        }
    }
    
    // 游戏结束
    gameOver() {
        this.state = GameState.GAME_OVER;
        document.getElementById('currentCoins').textContent = this.levelCoins;
        this.hideAllMenus();
        document.getElementById('gameOver').classList.remove('hidden');
    }
    
    // 关卡完成
    levelComplete() {
        this.state = GameState.LEVEL_COMPLETE;
        this.unlockNextLevel();
        document.getElementById('levelCoins').textContent = this.levelCoins;
        document.getElementById('totalLevelCoins').textContent = this.totalCoins;
        this.hideAllMenus();
        document.getElementById('levelComplete').classList.remove('hidden');
    }
    
    // 渲染游戏
    render() {
        if (!this.player) return;
        
        // 保存相机状态
        this.ctx.save();
        this.ctx.translate(-this.camera.x, 0);
        
        // 渲染背景
        this.renderBackground();
        
        // 渲染平台
        for (const platform of this.platforms) {
            this.renderPlatform(platform);
        }
        
        // 渲染移动平台
        for (const platform of this.movingPlatforms) {
            platform.draw(this.ctx);
        }
        
        // 渲染尖刺
        for (const spike of this.spikes) {
            spike.draw(this.ctx);
        }
        
        // 渲染金币
        for (const coin of this.coins) {
            coin.draw(this.ctx);
        }
        
        // 渲染终点
        if (this.finish) {
            this.finish.draw(this.ctx);
        }
        
        // 渲染角色
        this.player.draw(this.ctx);
        
        // 恢复相机状态
        this.ctx.restore();
    }
    
    // 渲染背景
    renderBackground() {
        // 渲染渐变背景
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(0.5, '#16213e');
        gradient.addColorStop(1, '#0f3460');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 渲染星星
        this.renderStars();
    }
    
    // 渲染星星
    renderStars() {
        // 简单的星星效果
        this.ctx.fillStyle = '#ffffff';
        const time = Date.now() * 0.001;
        
        for (let i = 0; i < 50; i++) {
            const x = (i * 137 + time * (i % 3 + 1) * 10) % this.canvas.width;
            const y = (i * 73) % (this.canvas.height - 100);
            const size = (i % 3) + 1;
            const alpha = 0.3 + Math.sin(time * 2 + i) * 0.3;
            
            this.ctx.globalAlpha = alpha;
            this.ctx.fillRect(Math.floor(x), Math.floor(y), size, size);
        }
        
        this.ctx.globalAlpha = 1;
    }
    
    // 渲染平台
    renderPlatform(platform) {
        // 渲染平台主体
        this.ctx.fillStyle = GAME_CONSTANTS.COLORS.ground;
        this.ctx.fillRect(
            Math.floor(platform.x),
            Math.floor(platform.y),
            platform.width,
            platform.height
        );
        
        // 渲染平台顶部边框
        this.ctx.fillStyle = '#00cc66';
        this.ctx.fillRect(
            Math.floor(platform.x),
            Math.floor(platform.y),
            platform.width,
            4
        );
        
        // 渲染平台纹理
        this.ctx.fillStyle = '#00aa55';
        const stripeWidth = 40;
        for (let i = 0; i < platform.width; i += stripeWidth) {
            if ((i / stripeWidth) % 2 === 0) {
                this.ctx.fillRect(
                    Math.floor(platform.x + i + 2),
                    Math.floor(platform.y + 4),
                    stripeWidth - 4,
                    platform.height - 4
                );
            }
        }
    }
}

// 启动游戏
window.addEventListener('DOMContentLoaded', () => {
    new Game();
});
