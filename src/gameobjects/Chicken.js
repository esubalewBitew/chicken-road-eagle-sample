import { GameObjects } from "phaser";

export class Chicken extends GameObjects.Container {
    constructor(scene, x, y) {
        super(scene, x, y);
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        // Create visual representation using container
        this.createChickenVisual();
        
        // Set physics properties
        this.body.setSize(30, 30);
        this.body.setCollideWorldBounds(true);
        
        // Movement properties
        this.speed = 200;
        this.isMoving = false;
    }

    createChickenVisual() {
        // Body (yellow/orange circle)
        const body = this.scene.add.circle(0, 0, 15, 0xffd700);
        body.setStrokeStyle(2, 0x000000, 0.3);
        this.add(body);
        
        // Head
        const head = this.scene.add.circle(0, -12, 10, 0xffeb3b);
        head.setStrokeStyle(2, 0x000000, 0.3);
        this.add(head);
        
        // Beak
        const beak = this.scene.add.triangle(8, -12, 0, 0, 7, -2, 0, 2, 0xff9800);
        beak.setStrokeStyle(1, 0x000000, 0.3);
        this.add(beak);
        
        // Eye
        const eye = this.scene.add.circle(3, -15, 2, 0x000000);
        this.add(eye);
        
        // Wing
        const wing = this.scene.add.ellipse(-8, 2, 12, 8, 0xffc107);
        wing.setStrokeStyle(1, 0x000000, 0.3);
        this.add(wing);
        
        // Legs
        const leftLeg = this.scene.add.rectangle(-5, 12, 3, 8, 0xff9800);
        this.add(leftLeg);
        const rightLeg = this.scene.add.rectangle(2, 12, 3, 8, 0xff9800);
        this.add(rightLeg);
        
        // Feet
        const leftFoot = this.scene.add.ellipse(-4, 20, 5, 3, 0xff5722);
        this.add(leftFoot);
        const rightFoot = this.scene.add.ellipse(3, 20, 5, 3, 0xff5722);
        this.add(rightFoot);
        
        this.setScale(1.5);
    }

    move(direction) {
        if (this.isMoving) return;
        
        this.isMoving = true;
        let targetX = this.x;
        let targetY = this.y;
        
        const gridSize = 60; // Grid size for movement
        
        switch(direction) {
            case 'up':
                targetY = this.y - gridSize;
                break;
            case 'down':
                targetY = this.y + gridSize;
                break;
            case 'left':
                targetX = this.x - gridSize;
                break;
            case 'right':
                targetX = this.x + gridSize;
                break;
        }
        
        // Animate movement
        this.scene.tweens.add({
            targets: this,
            x: targetX,
            y: targetY,
            duration: 200,
            ease: 'Power2',
            onComplete: () => {
                this.isMoving = false;
            }
        });
    }

    update() {
        // Keep chicken in bounds
        if (this.x < 30) this.x = 30;
        if (this.x > this.scene.scale.width - 30) this.x = this.scene.scale.width - 30;
        if (this.y < 30) this.y = 30;
        if (this.y > this.scene.scale.height - 30) this.y = this.scene.scale.height - 30;
    }
}

