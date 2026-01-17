import { Scene } from "phaser";

export class MenuScene extends Scene {
    constructor() {
        super("MenuScene");
    }

    init() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
    }

    create() {
        // Background gradient
        this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x1a1a2e)
            .setOrigin(0, 0);
        this.add.rectangle(0, 0, this.scale.width, this.scale.height / 2, 0x16213e)
            .setOrigin(0, 0)
            .setAlpha(0.5);

        // Title
        const title = this.add.bitmapText(
            this.scale.width / 2,
            80,
            "knighthawks",
            "GAME MENU",
            48,
            1
        );
        title.setOrigin(0.5, 0.5);
        title.postFX.addShine();

        // Avatar Customizer Button
        const avatarBtn = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2 - 60,
            300,
            80,
            0x3498db
        ).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.cameras.main.fadeOut(300, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start("AvatarScene");
            });
        })
        .on('pointerover', () => {
            avatarBtn.setFillStyle(0x2980b9);
            this.tweens.add({
                targets: avatarBtn,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 150,
                ease: 'Back.easeOut'
            });
        })
        .on('pointerout', () => {
            avatarBtn.setFillStyle(0x3498db);
            this.tweens.add({
                targets: avatarBtn,
                scaleX: 1,
                scaleY: 1,
                duration: 150
            });
        });

        const avatarText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 - 60,
            "pixelfont",
            "AVATAR CUSTOMIZER",
            24
        ).setOrigin(0.5, 0.5);

        // Chicken Road Game Button
        const gameBtn = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2 + 60,
            300,
            80,
            0xe74c3c
        ).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.cameras.main.fadeOut(300, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start("ChickenRoadScene");
            });
        })
        .on('pointerover', () => {
            gameBtn.setFillStyle(0xc0392b);
            this.tweens.add({
                targets: gameBtn,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 150,
                ease: 'Back.easeOut'
            });
        })
        .on('pointerout', () => {
            gameBtn.setFillStyle(0xe74c3c);
            this.tweens.add({
                targets: gameBtn,
                scaleX: 1,
                scaleY: 1,
                duration: 150
            });
        });

        const gameText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2 + 60,
            "pixelfont",
            "CHICKEN ROAD",
            24
        ).setOrigin(0.5, 0.5);

        // Animate buttons on create
        this.tweens.add({
            targets: [avatarBtn, gameBtn],
            alpha: { from: 0, to: 1 },
            y: { from: this.scale.height / 2, to: this.scale.height / 2 },
            duration: 500,
            ease: 'Back.easeOut',
            stagger: 100
        });

        // Instructions
        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 40,
            "pixelfont",
            "Select a game mode",
            16
        ).setOrigin(0.5, 0.5).setTint(0xcccccc);
    }
}