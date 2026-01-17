import { Scene } from "phaser";
import { Chicken } from "../gameobjects/Chicken";

export class ChickenRoadScene extends Scene {
    constructor() {
        super("ChickenRoadScene");
    }

    init() {
        this.cameras.main.fadeIn(500, 0, 0, 0);
        this.score = 0;
        this.lives = 3;
        this.gameSpeed = 2;
        this.gameState = 'waiting'; // waiting, playing, paused, gameover
        this.betAmount = 4.00;
        this.difficulty = 'easy'; // easy, medium, hard
        this.multiplier = 1.0;
    }

    create() {
        // Calculate game area (leave space for control panel at bottom)
        const controlPanelHeight = 120;
        this.gameAreaHeight = this.scale.height - controlPanelHeight;
        this.controlPanelHeight = controlPanelHeight;
        
        // Background - sky gradient
        this.add.rectangle(0, 0, this.scale.width, this.gameAreaHeight / 2, 0x87ceeb)
            .setOrigin(0, 0);
        this.add.rectangle(0, this.gameAreaHeight / 2, this.scale.width, this.gameAreaHeight / 2, 0x90ee90)
            .setOrigin(0, 0);
        
        // Sidewalk on the left
        const sidewalkWidth = 80;
        this.sidewalkWidth = sidewalkWidth;
        this.add.rectangle(0, 0, sidewalkWidth, this.gameAreaHeight, 0xd3d3d3)
            .setOrigin(0, 0);
        
        // Sidewalk pattern (bricks)
        for (let y = 0; y < this.gameAreaHeight; y += 20) {
            for (let x = 0; x < sidewalkWidth; x += 40) {
                this.add.rectangle(x + 20, y + 10, 35, 15, 0xc0c0c0)
                    .setOrigin(0, 0)
                    .setAlpha(0.3);
            }
        }
        
        // Streetlamp on sidewalk
        const lampX = sidewalkWidth / 2;
        const lampY = this.gameAreaHeight / 3;
        const lampPost = this.add.rectangle(lampX, lampY, 8, 60, 0x696969);
        const lampTop = this.add.circle(lampX, lampY - 30, 15, 0xffd700);
        lampTop.setAlpha(0.8);
        const lampLight = this.add.circle(lampX, lampY - 30, 12, 0xffff00);
        lampLight.setAlpha(0.6);
        
        // Tree on sidewalk
        const treeX = sidewalkWidth / 2;
        const treeY = this.gameAreaHeight / 4;
        const treeTrunk = this.add.rectangle(treeX, treeY, 15, 40, 0x8b4513);
        const treeLeaves = this.add.circle(treeX, treeY - 25, 25, 0x228b22);

        // Initialize cars group and multipliers group
        this.carsGroup = this.physics.add.group();
        this.multipliersGroup = this.physics.add.group();
        
        // Create roads (horizontal lanes) - adjust for game area
        this.roads = [];
        const roadColors = [0x696969, 0x555555, 0x404040];
        const numRoads = 6;
        
        for (let i = 0; i < numRoads; i++) {
            const roadY = (this.gameAreaHeight / (numRoads + 1)) * (i + 1);
            const road = {
                y: roadY,
                color: roadColors[i % roadColors.length],
                cars: [],
                direction: i % 2 === 0 ? 1 : -1, // Alternate directions
                speed: 2 + Math.random() * 3
            };
            
            // Draw road (starting after sidewalk)
            this.add.rectangle(sidewalkWidth, roadY, this.scale.width - sidewalkWidth, 50, road.color)
                .setOrigin(0, 0.5);
            
            // Road lines (dashed)
            for (let j = sidewalkWidth; j < this.scale.width; j += 40) {
                this.add.rectangle(j, roadY, 20, 3, 0xffff00)
                    .setOrigin(0, 0.5);
            }
            
            // Add multipliers (manhole covers) randomly on roads
            if (Math.random() > 0.5) {
                const multiplierX = sidewalkWidth + 50 + Math.random() * (this.scale.width - sidewalkWidth - 100);
                const multiplierValue = 1.0 + (Math.random() * 0.2); // 1.0x to 1.2x
                this.createMultiplier(multiplierX, roadY, multiplierValue);
            }
            
            this.roads.push(road);
            
            // Create initial cars for this road
            this.createCarsForRoad(road, i);
        }

        // Create chicken at starting position (on sidewalk)
        this.chicken = new Chicken(this, sidewalkWidth / 2, this.gameAreaHeight - 50);
        this.chicken.setVisible(false); // Hide until game starts
        
        // Store for reference
        this.sidewalkWidth = sidewalkWidth;
        
        // Set up collision detection
        this.physics.add.overlap(this.chicken, this.carsGroup, this.hitCar, null, this);
        this.physics.add.overlap(this.chicken, this.multipliersGroup, this.collectMultiplier, null, this);
        
        // Input controls (only active when playing)
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,S,A,D');
        
        // Touch/Mouse controls (only in game area, not control panel)
        this.input.on('pointerdown', (pointer) => {
            // Only handle game area touches when playing
            if (this.gameState === 'playing' && pointer.y < this.gameAreaHeight) {
                this.handleTouchInput(pointer.x, pointer.y);
            }
        });

        // Create control panel at bottom
        this.createControlPanel();
        
        // HUD
        this.createHUD();
        
        // NOW set up game area touch controls (after buttons are created)
        this.input.on('pointerdown', (pointer) => {
            // Only handle game area touches when playing
            // Don't handle if clicking in control panel area (below gameAreaHeight)
            if (this.gameState === 'playing' && pointer.y < this.gameAreaHeight) {
                this.handleTouchInput(pointer.x, pointer.y);
            }
        });
        
        // Also handle touch events specifically for better mobile support
        this.input.addPointer(2); // Allow multiple touch points

        // Game loop for moving cars (only when playing)
        this.carUpdateEvent = this.time.addEvent({
            delay: 16, // ~60fps
            callback: this.updateCars,
            callbackScope: this,
            loop: true,
            paused: true
        });

        // Score timer (only when playing)
        this.scoreEvent = this.time.addEvent({
            delay: 1000,
            callback: () => {
                if (this.gameState === 'playing') {
                    this.score += 10;
                    this.updateHUD();
                }
            },
            loop: true,
            paused: true
        });
    }
    
    createMultiplier(x, y, value) {
        const multiplier = this.add.container(x, y);
        this.physics.add.existing(multiplier);
        
        // Manhole cover (circle) - don't call setInteractive at all
        const cover = this.add.circle(0, 0, 20, 0x696969);
        cover.setStrokeStyle(2, 0x000000, 0.8);
        multiplier.add(cover);
        
        // Inner circle
        const inner = this.add.circle(0, 0, 15, 0x555555);
        multiplier.add(inner);
        
        // Multiplier text
        const text = this.add.bitmapText(0, 0, "pixelfont", `${value.toFixed(2)}x`, 12)
            .setOrigin(0.5, 0.5)
            .setTint(0xffff00);
        multiplier.add(text);
        
        multiplier.body.setSize(40, 40);
        multiplier.body.setImmovable(true);
        multiplier.multiplierValue = value;
        
        this.multipliersGroup.add(multiplier);
    }
    
    collectMultiplier(chicken, multiplier) {
        this.multiplier *= multiplier.multiplierValue;
        multiplier.destroy();
        
        // Show multiplier collected message
        const msg = this.add.bitmapText(
            chicken.x,
            chicken.y - 30,
            "pixelfont",
            `+${multiplier.multiplierValue.toFixed(2)}x`,
            16
        ).setOrigin(0.5, 0.5).setTint(0x00ff00);
        
        this.tweens.add({
            targets: msg,
            y: msg.y - 50,
            alpha: 0,
            duration: 1000,
            onComplete: () => msg.destroy()
        });
        
        this.updateHUD();
    }
    
    createControlPanel() {
        const panelY = this.gameAreaHeight;
        const panelHeight = this.controlPanelHeight;
        
        // Fixed sizing (no mobile responsiveness)
        const buttonSize = 40;
        const fontSize = 24;
        const smallFontSize = 18;
        
        // Control panel background
        const panelBg = this.add.rectangle(
            this.scale.width / 2,
            panelY + panelHeight / 2,
            this.scale.width,
            panelHeight,
            0x2c3e50
        ).setOrigin(0.5, 0.5);
        
        // Bet amount row
        const betY = panelY + 25;
        const buttonSpacing = 50;
        
        // Minus button
        const minusBtn = this.add.rectangle(buttonSpacing, betY, buttonSize, buttonSize, 0xe74c3c)
            .setInteractive()
            .on('pointerdown', () => {
                if (this.gameState === 'waiting') {
                    this.betAmount = Math.max(1.00, this.betAmount - 0.25);
                    this.updateControlPanel();
                }
            });
        const minusText = this.add.bitmapText(buttonSpacing, betY, "pixelfont", "-", fontSize);
        minusText.setOrigin(0.5, 0.5);
        
        // Bet amount display
        this.betText = this.add.bitmapText(
            this.scale.width / 2,
            betY,
            "pixelfont",
            this.betAmount.toFixed(2),
            fontSize
        ).setOrigin(0.5, 0.5).setTint(0xffffff);
        
        // Plus button
        const plusBtn = this.add.rectangle(this.scale.width - buttonSpacing, betY, buttonSize, buttonSize, 0x2ecc71)
            .setInteractive()
            .on('pointerdown', () => {
                if (this.gameState === 'waiting') {
                    this.betAmount = Math.min(10.00, this.betAmount + 0.25);
                    this.updateControlPanel();
                }
            });
        const plusText = this.add.bitmapText(this.scale.width - buttonSpacing, betY, "pixelfont", "+", fontSize);
        plusText.setOrigin(0.5, 0.5);
        
        // Difficulty selector
        const diffY = panelY + 60;
        const diffTextX = this.scale.width / 2 - 60;
        const difficultyText = this.add.bitmapText(
            diffTextX,
            diffY,
            "pixelfont",
            this.getDifficultyText(),
            smallFontSize
        ).setOrigin(0, 0.5).setTint(0xffffff);
        
        const diffBtn = this.add.rectangle(
            this.scale.width / 2 + 40,
            diffY,
            100,
            30,
            0x34495e
        )
        .setInteractive()
        .on('pointerdown', () => {
            if (this.gameState === 'waiting') {
                const difficulties = ['easy', 'medium', 'hard'];
                const currentIndex = difficulties.indexOf(this.difficulty);
                this.difficulty = difficulties[(currentIndex + 1) % difficulties.length];
                difficultyText.setText(this.getDifficultyText());
                this.updateDifficulty();
            }
        });
        
        const diffArrow = this.add.bitmapText(
            this.scale.width / 2 + 90,
            diffY,
            "pixelfont",
            "▼",
            14
        ).setOrigin(0.5, 0.5);
        
        // Start button
        const startBtnHeight = 50;
        const startBtnY = panelY + panelHeight - 30;
        const startBtnWidth = this.scale.width - 40;
        const startBtn = this.add.rectangle(
            this.scale.width / 2,
            startBtnY,
            startBtnWidth,
            startBtnHeight,
            0x2ecc71
        );
        
        // Start button
        startBtn.setInteractive()
            .on('pointerdown', () => {
                if (this.gameState === 'waiting') {
                    this.startGame();
                }
            })
            .on('pointerover', () => {
                if (this.gameState === 'waiting') {
                    startBtn.setFillStyle(0x27ae60);
                }
            })
            .on('pointerout', () => {
                if (this.gameState === 'waiting') {
                    startBtn.setFillStyle(0x2ecc71);
                }
            });
        
        // Make text non-interactive so it doesn't block button clicks
        this.startButtonText = this.add.bitmapText(
            this.scale.width / 2,
            startBtnY,
            "pixelfont",
            "START",
            22
        ).setOrigin(0.5, 0.5).setTint(0xffffff);
        
        this.startBtn = startBtn;
        this.difficultyText = difficultyText;
    }
    
    getDifficultyText() {
        const texts = {
            'easy': 'EASY',
            'medium': 'MEDIUM',
            'hard': 'HARD'
        };
        return texts[this.difficulty] || 'EASY';
    }
    
    updateDifficulty() {
        switch(this.difficulty) {
            case 'easy':
                this.gameSpeed = 1.5;
                this.lives = 5;
                break;
            case 'medium':
                this.gameSpeed = 2.5;
                this.lives = 3;
                break;
            case 'hard':
                this.gameSpeed = 3.5;
                this.lives = 2;
                break;
        }
        this.updateHUD();
    }
    
    startGame() {
        // Prevent multiple calls
        if (this.gameState !== 'waiting') {
            console.log('Game already started or not in waiting state');
            return;
        }
        
        console.log('Starting game...'); // Debug log
        
        this.gameState = 'playing';
        this.chicken.setVisible(true);
        this.chicken.x = this.sidewalkWidth / 2; // Sidewalk position
        this.chicken.y = this.gameAreaHeight - 50;
        
        // Resume game loops
        if (this.carUpdateEvent) {
            this.carUpdateEvent.paused = false;
        }
        if (this.scoreEvent) {
            this.scoreEvent.paused = false;
        }
        
        // Update start button
        if (this.startButtonText) {
            this.startButtonText.setText("PLAYING...");
        }
        if (this.startBtn) {
            this.startBtn.setFillStyle(0x95a5a6);
            this.startBtn.disableInteractive();
        }
        
        // Hide/disable betting controls
        if (this.betText) {
            this.betText.setAlpha(0.5);
        }
        
        console.log('Game started successfully!'); // Debug log
    }
    
    updateControlPanel() {
        if (this.betText) {
            this.betText.setText(this.betAmount.toFixed(2));
        }
    }

    createCarsForRoad(road, roadIndex) {
        const carColors = [0xff0000, 0x0000ff, 0x00ff00, 0xffff00, 0xff00ff];
        const numCars = 2 + Math.floor(Math.random() * 2);
        const spacing = this.scale.width / (numCars + 1);

        for (let i = 0; i < numCars; i++) {
            const carX = road.direction === 1 
                ? -50 - (i * spacing) 
                : this.scale.width + 50 + (i * spacing);
            
            // Create car container - don't call setInteractive at all
            const car = this.add.container(carX, road.y);
            this.physics.add.existing(car);
            
            // Car body - don't call setInteractive
            const carBody = this.add.rectangle(0, 0, 60, 35, carColors[roadIndex % carColors.length]);
            carBody.setStrokeStyle(2, 0x000000, 0.5);
            car.add(carBody);
            
            // Add windows - don't call setInteractive
            const leftWindow = this.add.rectangle(-15, 0, 20, 15, 0x87ceeb);
            leftWindow.setAlpha(0.7);
            car.add(leftWindow);
            const rightWindow = this.add.rectangle(15, 0, 20, 15, 0x87ceeb);
            rightWindow.setAlpha(0.7);
            car.add(rightWindow);
            
            // Set physics
            car.body.setSize(60, 35);
            car.body.setImmovable(true);
            
            car.road = road;
            car.speed = road.speed * road.direction;
            
            this.carsGroup.add(car);
            road.cars.push(car);
        }
    }

    updateCars() {
        if (this.gameState !== 'playing') return;
        
        this.carsGroup.children.entries.forEach(car => {
            car.x += car.speed * this.gameSpeed;
            
            // Reset car position when it goes off screen (accounting for sidewalk)
            if (car.speed > 0 && car.x > this.scale.width + 100) {
                car.x = this.sidewalkWidth - 100 - Math.random() * 200; // Start from sidewalk edge
            } else if (car.speed < 0 && car.x < this.sidewalkWidth - 100) {
                car.x = this.scale.width + 100 + Math.random() * 200;
            }
        });
    }

    handleTouchInput(x, y) {
        if (this.chicken.isMoving) return;
        
        const dx = x - this.chicken.x;
        const dy = y - this.chicken.y;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            // Horizontal movement
            if (dx > 0) {
                this.chicken.move('right');
            } else {
                this.chicken.move('left');
            }
        } else {
            // Vertical movement
            if (dy > 0) {
                this.chicken.move('down');
            } else {
                this.chicken.move('up');
            }
        }
    }

    update() {
        // Only process game logic when playing
        if (this.gameState !== 'playing') return;
        
        // Keyboard controls
        if (!this.chicken.isMoving) {
            if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.wasd.W)) {
                this.chicken.move('up');
            } else if (Phaser.Input.Keyboard.JustDown(this.cursors.down) || Phaser.Input.Keyboard.JustDown(this.wasd.S)) {
                this.chicken.move('down');
            } else if (Phaser.Input.Keyboard.JustDown(this.cursors.left) || Phaser.Input.Keyboard.JustDown(this.wasd.A)) {
                this.chicken.move('left');
            } else if (Phaser.Input.Keyboard.JustDown(this.cursors.right) || Phaser.Input.Keyboard.JustDown(this.wasd.D)) {
                this.chicken.move('right');
            }
        }

        this.chicken.update();
        
        // Keep chicken on sidewalk or road (not off screen)
        if (this.chicken.x < this.sidewalkWidth / 2) this.chicken.x = this.sidewalkWidth / 2;
        if (this.chicken.x > this.scale.width - 10) this.chicken.x = this.scale.width - 10;

        // Check if chicken reached top (level complete)
        if (this.chicken.y < 50) {
            this.levelComplete();
        }
    }

    hitCar(chicken, car) {
        this.lives--;
        this.updateHUD();
        
        // Flash effect
        this.cameras.main.flash(200, 255, 0, 0);
        this.cameras.main.shake(200, 0.02);
        
        // Reset chicken position
        this.chicken.x = this.sidewalkWidth / 2;
        this.chicken.y = this.gameAreaHeight - 50;
        
        if (this.lives <= 0) {
            this.gameOver();
        }
    }

    levelComplete() {
        this.score += 500;
        this.gameSpeed += 0.5;
        this.chicken.x = this.sidewalkWidth / 2; // Sidewalk position
        this.chicken.y = this.gameAreaHeight - 50;
        
        // Show level complete message
        const message = this.add.bitmapText(
            this.scale.width / 2,
            this.gameAreaHeight / 2,
            "pixelfont",
            "LEVEL COMPLETE!\n+500 POINTS",
            24
        ).setOrigin(0.5, 0.5).setTint(0x00ff00);
        
        this.time.delayedCall(2000, () => {
            message.destroy();
        });
        
        this.updateHUD();
    }

    createHUD() {
        // Fixed font sizes
        const hudFontSize = 20;
        const buttonWidth = 120;
        const buttonHeight = 45;
        
        this.scoreText = this.add.bitmapText(20, 20, "pixelfont", `SCORE: ${this.score}`, hudFontSize)
            .setTint(0xffffff);
        this.livesText = this.add.bitmapText(20, 50, "pixelfont", `LIVES: ${this.lives}`, hudFontSize)
            .setTint(0xffffff);
        
        // Back to menu button
        const menuBtn = this.add.rectangle(
            this.scale.width - 80,
            30,
            buttonWidth,
            buttonHeight,
            0x3498db
        );
        menuBtn.setInteractive()
            .on('pointerdown', () => {
                this.cameras.main.fadeOut(300, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    this.scene.start("MenuScene");
                });
            })
            .on('pointerover', () => {
                menuBtn.setFillStyle(0x2980b9);
            })
            .on('pointerout', () => {
                menuBtn.setFillStyle(0x3498db);
            });

        this.add.bitmapText(
            this.scale.width - 80,
            30,
            "pixelfont",
            "MENU",
            18
        ).setOrigin(0.5, 0.5);
    }

    updateHUD() {
        if (this.scoreText) {
            const totalScore = (this.score * this.multiplier).toFixed(0);
            const scoreText = `SCORE: ${totalScore} (${this.multiplier.toFixed(2)}x)`;
            this.scoreText.setText(scoreText);
        }
        if (this.livesText) {
            this.livesText.setText(`LIVES: ${this.lives}`);
        }
    }
    
    gameOver() {
        this.gameState = 'gameover';
        const finalScore = Math.floor(this.score * this.multiplier);
        this.scene.start("GameOverScene", { 
            points: finalScore,
            gameType: "chicken"
        });
    }
}

