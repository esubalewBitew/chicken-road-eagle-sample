import { Scene } from "phaser";

export class GameOverScene extends Scene {
    end_points = 0;
    gameType = null;
    
    constructor() {
        super("GameOverScene");
    }

    init(data) {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
        this.end_points = data.points || 0;
        this.gameType = data.gameType || "main";
    }

    create() {
        // Background gradient
        this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x1a1a2e)
            .setOrigin(0, 0);
        this.add.rectangle(0, 0, this.scale.width, this.scale.height / 2, 0x16213e)
            .setOrigin(0, 0)
            .setAlpha(0.5);

        // Background rectangles for text
        this.add.rectangle(
            0,
            this.scale.height / 2 - 40,
            this.scale.width,
            140,
            0xffffff
        ).setAlpha(.8).setOrigin(0, 0.5);
        
        this.add.rectangle(
            0,
            this.scale.height / 2 + 100,
            this.scale.width,
            180,
            0x000000
        ).setAlpha(.8).setOrigin(0, 0.5);

        // Game Over text
        const gameover_text = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 - 40,
            "knighthawks",
            "GAME\nOVER",
            62,
            1
        );
        gameover_text.setOrigin(0.5, 0.5);
        gameover_text.postFX.addShine();

        // Points display
        const pointsText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 50,
            "pixelfont",
            `YOUR POINTS: ${this.end_points}`,
            28
        ).setOrigin(0.5, 0.5).setTint(0xffff00);

        // Animate points text
        this.tweens.add({
            targets: pointsText,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Create interactive buttons
        this.createButtons();

        // Add blinking instruction
        const instructionText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 30,
            "pixelfont",
            "Tap a button to continue",
            16
        ).setOrigin(0.5, 0.5).setTint(0xcccccc);

        this.tweens.add({
            targets: instructionText,
            alpha: 0.3,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    createButtons() {
        const buttonY = this.scale.height / 2 + 130;
        const buttonSpacing = 100;
        const buttonWidth = 220;
        const buttonHeight = 50;

        // Restart Game Button
        const restartBtn = this.add.rectangle(
            this.scale.width / 2,
            buttonY - 30,
            buttonWidth,
            buttonHeight,
            0x2ecc71
        ).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.handleRestart();
        })
        .on('pointerover', () => {
            restartBtn.setFillStyle(0x27ae60);
            this.scene.tweens.add({
                targets: restartBtn,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 100,
                ease: 'Back.easeOut'
            });
        })
        .on('pointerout', () => {
            restartBtn.setFillStyle(0x2ecc71);
            this.scene.tweens.add({
                targets: restartBtn,
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });

        const restartText = this.add.bitmapText(
            this.scale.width / 2,
            buttonY - 30,
            "pixelfont",
            "RESTART GAME",
            20
        ).setOrigin(0.5, 0.5);

        // Main Menu Button
        const menuBtn = this.add.rectangle(
            this.scale.width / 2,
            buttonY + 30,
            buttonWidth,
            buttonHeight,
            0x3498db
        ).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.handleMenu();
        })
        .on('pointerover', () => {
            menuBtn.setFillStyle(0x2980b9);
            this.scene.tweens.add({
                targets: menuBtn,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 100,
                ease: 'Back.easeOut'
            });
        })
        .on('pointerout', () => {
            menuBtn.setFillStyle(0x3498db);
            this.scene.tweens.add({
                targets: menuBtn,
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });

        const menuText = this.add.bitmapText(
            this.scale.width / 2,
            buttonY + 30,
            "pixelfont",
            "MAIN MENU",
            20
        ).setOrigin(0.5, 0.5);

        // Store button references for animations
        this.restartBtn = restartBtn;
        this.menuBtn = menuBtn;
    }

    handleRestart() {
        // Fade out and restart the appropriate game
        this.cameras.main.fadeOut(500, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => {
            if (this.gameType === "chicken") {
                this.scene.start("ChickenRoadScene");
            } else {
                this.scene.start("MainScene");
            }
        });
    }

    handleMenu() {
        // Fade out and go to menu
        this.cameras.main.fadeOut(500, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => {
            this.scene.start("MenuScene");
        });
    }
}