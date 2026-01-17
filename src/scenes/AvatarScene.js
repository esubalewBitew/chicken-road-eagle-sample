import { Scene } from "phaser";

export class AvatarScene extends Scene {
    constructor() {
        super("AvatarScene");
    }

    init() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);
        
        // Avatar customization state
        this.avatarConfig = {
            avatarType: 0, // 0 = simple, 1 = complex1, 2 = complex2
            hairColor: 0xff6b35,
            skinColor: 0xffdbac,
            shirtColor: 0x4a90e2,
            pantsColor: 0x2c3e50,
            hairStyle: 0, // 0 = short, 1 = medium, 2 = long
            eyeColor: 0x000000,
            accessoryColor: 0xffd700
        };
    }

    create() {
        // Background gradient effect
        this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x1a1a2e)
            .setOrigin(0, 0);
        this.add.rectangle(0, 0, this.scale.width, this.scale.height / 2, 0x16213e)
            .setOrigin(0, 0)
            .setAlpha(0.5);

        // Title
        const title = this.add.bitmapText(
            this.scale.width / 2,
            40,
            "pixelfont",
            "AVATAR CUSTOMIZER",
            32
        ).setOrigin(0.5, 0.5);
        title.postFX.addShine();

        // Create avatar display area
        this.createAvatar();

        // Create customization UI
        this.createCustomizationUI();

        // Instructions
        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 20,
            "pixelfont",
            "Click buttons to customize your avatar",
            16
        ).setOrigin(0.5, 0.5).setTint(0xcccccc);
    }

    createAvatar() {
        const centerX = this.scale.width / 2;
        const centerY = this.scale.height / 2 - 20;

        // Avatar container (for easy updates)
        this.avatarContainer = this.add.container(centerX, centerY);

        // Draw avatar parts
        this.drawAvatar();
    }

    drawAvatar() {
        // Clear previous avatar
        this.avatarContainer.removeAll(true);

        const { avatarType, hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor, accessoryColor } = this.avatarConfig;

        if (avatarType === 0) {
            this.drawSimpleAvatar(hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor);
        } else if (avatarType === 1) {
            this.drawComplexAvatar1(hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor, accessoryColor);
        } else {
            this.drawComplexAvatar2(hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor, accessoryColor);
        }

        // Add subtle animation
        this.tweens.add({
            targets: this.avatarContainer,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    drawSimpleAvatar(hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor) {
        // Body (shirt)
        const body = this.add.rectangle(0, 20, 80, 100, shirtColor);
        body.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(body);

        // Pants
        const pants = this.add.rectangle(0, 70, 80, 60, pantsColor);
        pants.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(pants);

        // Head
        const head = this.add.circle(0, -40, 35, skinColor);
        head.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(head);

        // Hair styles
        if (hairStyle === 0) {
            const hair = this.add.ellipse(0, -55, 50, 25, hairColor);
            hair.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hair);
        } else if (hairStyle === 1) {
            const hair = this.add.ellipse(0, -60, 55, 35, hairColor);
            hair.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hair);
            const hairLeft = this.add.ellipse(-20, -50, 15, 20, hairColor);
            hairLeft.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairLeft);
            const hairRight = this.add.ellipse(20, -50, 15, 20, hairColor);
            hairRight.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairRight);
        } else {
            const hair = this.add.ellipse(0, -65, 60, 45, hairColor);
            hair.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hair);
            const hairLeft = this.add.ellipse(-25, -45, 20, 35, hairColor);
            hairLeft.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairLeft);
            const hairRight = this.add.ellipse(25, -45, 20, 35, hairColor);
            hairRight.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairRight);
        }

        // Eyes
        const leftEye = this.add.circle(-12, -45, 4, eyeColor);
        this.avatarContainer.add(leftEye);
        const rightEye = this.add.circle(12, -45, 4, eyeColor);
        this.avatarContainer.add(rightEye);

        // Nose
        const nose = this.add.triangle(0, -35, 0, 0, -3, 8, 3, 8, skinColor);
        nose.setStrokeStyle(1, 0x000000, 0.2);
        this.avatarContainer.add(nose);

        // Mouth
        const mouth = this.add.ellipse(0, -25, 12, 6, 0xff6b6b);
        this.avatarContainer.add(mouth);
    }

    drawComplexAvatar1(hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor, accessoryColor) {
        // Detailed body with shoulders
        const body = this.add.rectangle(0, 25, 90, 110, shirtColor);
        body.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(body);

        // Shoulders
        const leftShoulder = this.add.ellipse(-35, 15, 25, 20, shirtColor);
        leftShoulder.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftShoulder);
        const rightShoulder = this.add.ellipse(35, 15, 25, 20, shirtColor);
        rightShoulder.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightShoulder);

        // Arms
        const leftArm = this.add.rectangle(-40, 50, 20, 60, skinColor);
        leftArm.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftArm);
        const rightArm = this.add.rectangle(40, 50, 20, 60, skinColor);
        rightArm.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightArm);

        // Hands
        const leftHand = this.add.circle(-40, 80, 10, skinColor);
        leftHand.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftHand);
        const rightHand = this.add.circle(40, 80, 10, skinColor);
        rightHand.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightHand);

        // Pants with legs
        const pants = this.add.rectangle(0, 85, 90, 70, pantsColor);
        pants.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(pants);

        // Legs
        const leftLeg = this.add.rectangle(-20, 120, 25, 50, pantsColor);
        leftLeg.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftLeg);
        const rightLeg = this.add.rectangle(20, 120, 25, 50, pantsColor);
        rightLeg.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightLeg);

        // Feet
        const leftFoot = this.add.ellipse(-20, 145, 30, 15, 0x2c3e50);
        leftFoot.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftFoot);
        const rightFoot = this.add.ellipse(20, 145, 30, 15, 0x2c3e50);
        rightFoot.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightFoot);

        // Neck
        const neck = this.add.rectangle(0, -5, 30, 20, skinColor);
        neck.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(neck);

        // Head
        const head = this.add.circle(0, -45, 40, skinColor);
        head.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(head);

        // Hair with more detail
        if (hairStyle === 0) {
            const hair = this.add.ellipse(0, -60, 60, 30, hairColor);
            hair.setStrokeStyle(3, 0x000000, 0.4);
            this.avatarContainer.add(hair);
            // Hair texture
            for (let i = -20; i <= 20; i += 10) {
                const hairStrand = this.add.ellipse(i, -55, 8, 15, Phaser.Display.Color.ValueToColor(hairColor).darken(20).color);
                this.avatarContainer.add(hairStrand);
            }
        } else if (hairStyle === 1) {
            const hair = this.add.ellipse(0, -65, 65, 40, hairColor);
            hair.setStrokeStyle(3, 0x000000, 0.4);
            this.avatarContainer.add(hair);
            const hairLeft = this.add.ellipse(-25, -55, 20, 25, hairColor);
            hairLeft.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairLeft);
            const hairRight = this.add.ellipse(25, -55, 20, 25, hairColor);
            hairRight.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairRight);
        } else {
            const hair = this.add.ellipse(0, -70, 70, 50, hairColor);
            hair.setStrokeStyle(3, 0x000000, 0.4);
            this.avatarContainer.add(hair);
            const hairLeft = this.add.ellipse(-30, -50, 25, 40, hairColor);
            hairLeft.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairLeft);
            const hairRight = this.add.ellipse(30, -50, 25, 40, hairColor);
            hairRight.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairRight);
        }

        // Eyebrows
        const leftEyebrow = this.add.ellipse(-15, -50, 12, 4, hairColor);
        this.avatarContainer.add(leftEyebrow);
        const rightEyebrow = this.add.ellipse(15, -50, 12, 4, hairColor);
        this.avatarContainer.add(rightEyebrow);

        // Eyes with highlights
        const leftEye = this.add.circle(-15, -40, 6, eyeColor);
        this.avatarContainer.add(leftEye);
        const leftEyeHighlight = this.add.circle(-13, -42, 2, 0xffffff);
        this.avatarContainer.add(leftEyeHighlight);
        
        const rightEye = this.add.circle(15, -40, 6, eyeColor);
        this.avatarContainer.add(rightEye);
        const rightEyeHighlight = this.add.circle(17, -42, 2, 0xffffff);
        this.avatarContainer.add(rightEyeHighlight);

        // Nose with nostrils
        const nose = this.add.triangle(0, -30, 0, 0, -4, 10, 4, 10, skinColor);
        nose.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(nose);
        const leftNostril = this.add.circle(-3, -25, 2, 0x000000);
        this.avatarContainer.add(leftNostril);
        const rightNostril = this.add.circle(3, -25, 2, 0x000000);
        this.avatarContainer.add(rightNostril);

        // Mouth with teeth
        const mouth = this.add.ellipse(0, -18, 16, 8, 0xff6b6b);
        this.avatarContainer.add(mouth);
        const teeth = this.add.rectangle(0, -18, 12, 4, 0xffffff);
        this.avatarContainer.add(teeth);

        // Accessory - Hat
        const hat = this.add.ellipse(0, -75, 70, 20, accessoryColor);
        hat.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(hat);
        const hatTop = this.add.ellipse(0, -85, 30, 15, accessoryColor);
        hatTop.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(hatTop);
    }

    drawComplexAvatar2(hairColor, skinColor, shirtColor, pantsColor, hairStyle, eyeColor, accessoryColor) {
        // Athletic body build
        const body = this.add.rectangle(0, 30, 100, 120, shirtColor);
        body.setStrokeStyle(3, 0x000000, 0.5);
        this.avatarContainer.add(body);

        // Chest definition
        const chest = this.add.ellipse(0, 20, 60, 40, Phaser.Display.Color.ValueToColor(shirtColor).lighten(10).color);
        chest.setStrokeStyle(2, 0x000000, 0.2);
        this.avatarContainer.add(chest);

        // Broad shoulders
        const leftShoulder = this.add.ellipse(-40, 10, 30, 25, shirtColor);
        leftShoulder.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(leftShoulder);
        const rightShoulder = this.add.ellipse(40, 10, 30, 25, shirtColor);
        rightShoulder.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(rightShoulder);

        // Muscular arms
        const leftArm = this.add.rectangle(-45, 55, 25, 70, skinColor);
        leftArm.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(leftArm);
        const leftBicep = this.add.ellipse(-45, 50, 20, 15, Phaser.Display.Color.ValueToColor(skinColor).darken(15).color);
        this.avatarContainer.add(leftBicep);
        
        const rightArm = this.add.rectangle(45, 55, 25, 70, skinColor);
        rightArm.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(rightArm);
        const rightBicep = this.add.ellipse(45, 50, 20, 15, Phaser.Display.Color.ValueToColor(skinColor).darken(15).color);
        this.avatarContainer.add(rightBicep);

        // Hands with fingers
        const leftHand = this.add.circle(-45, 90, 12, skinColor);
        leftHand.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftHand);
        for (let i = 0; i < 4; i++) {
            const finger = this.add.rectangle(-50 + i * 3, 95, 2, 8, skinColor);
            this.avatarContainer.add(finger);
        }
        
        const rightHand = this.add.circle(45, 90, 12, skinColor);
        rightHand.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightHand);
        for (let i = 0; i < 4; i++) {
            const finger = this.add.rectangle(50 - i * 3, 95, 2, 8, skinColor);
            this.avatarContainer.add(finger);
        }

        // Waist
        const waist = this.add.rectangle(0, 90, 80, 20, shirtColor);
        waist.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(waist);

        // Pants
        const pants = this.add.rectangle(0, 100, 100, 80, pantsColor);
        pants.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(pants);

        // Muscular legs
        const leftLeg = this.add.rectangle(-25, 140, 30, 60, pantsColor);
        leftLeg.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(leftLeg);
        const leftThigh = this.add.ellipse(-25, 130, 25, 20, Phaser.Display.Color.ValueToColor(pantsColor).darken(10).color);
        this.avatarContainer.add(leftThigh);
        
        const rightLeg = this.add.rectangle(25, 140, 30, 60, pantsColor);
        rightLeg.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(rightLeg);
        const rightThigh = this.add.ellipse(25, 130, 25, 20, Phaser.Display.Color.ValueToColor(pantsColor).darken(10).color);
        this.avatarContainer.add(rightThigh);

        // Shoes
        const leftShoe = this.add.ellipse(-25, 170, 35, 20, 0x1a1a1a);
        leftShoe.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(leftShoe);
        const rightShoe = this.add.ellipse(25, 170, 35, 20, 0x1a1a1a);
        rightShoe.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(rightShoe);

        // Neck
        const neck = this.add.rectangle(0, -10, 35, 25, skinColor);
        neck.setStrokeStyle(3, 0x000000, 0.4);
        this.avatarContainer.add(neck);

        // Head
        const head = this.add.circle(0, -50, 45, skinColor);
        head.setStrokeStyle(3, 0x000000, 0.5);
        this.avatarContainer.add(head);

        // Detailed hair
        if (hairStyle === 0) {
            const hair = this.add.ellipse(0, -65, 70, 35, hairColor);
            hair.setStrokeStyle(3, 0x000000, 0.4);
            this.avatarContainer.add(hair);
            // Hair texture lines
            for (let i = -25; i <= 25; i += 8) {
                const hairLine = this.add.ellipse(i, -60, 6, 20, Phaser.Display.Color.ValueToColor(hairColor).darken(25).color);
                this.avatarContainer.add(hairLine);
            }
        } else if (hairStyle === 1) {
            const hair = this.add.ellipse(0, -70, 75, 45, hairColor);
            hair.setStrokeStyle(3, 0x000000, 0.4);
            this.avatarContainer.add(hair);
            const hairLeft = this.add.ellipse(-30, -60, 25, 30, hairColor);
            hairLeft.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairLeft);
            const hairRight = this.add.ellipse(30, -60, 25, 30, hairColor);
            hairRight.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairRight);
        } else {
            const hair = this.add.ellipse(0, -75, 80, 55, hairColor);
            hair.setStrokeStyle(3, 0x000000, 0.4);
            this.avatarContainer.add(hair);
            const hairLeft = this.add.ellipse(-35, -55, 30, 45, hairColor);
            hairLeft.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairLeft);
            const hairRight = this.add.ellipse(35, -55, 30, 45, hairColor);
            hairRight.setStrokeStyle(2, 0x000000, 0.3);
            this.avatarContainer.add(hairRight);
        }

        // Eyebrows
        const leftEyebrow = this.add.ellipse(-18, -45, 15, 5, hairColor);
        this.avatarContainer.add(leftEyebrow);
        const rightEyebrow = this.add.ellipse(18, -45, 15, 5, hairColor);
        this.avatarContainer.add(rightEyebrow);

        // Detailed eyes
        const leftEye = this.add.circle(-18, -35, 7, eyeColor);
        this.avatarContainer.add(leftEye);
        const leftEyeWhite = this.add.circle(-18, -35, 5, 0xffffff);
        this.avatarContainer.add(leftEyeWhite);
        const leftEyePupil = this.add.circle(-18, -35, 3, eyeColor);
        this.avatarContainer.add(leftEyePupil);
        const leftEyeHighlight = this.add.circle(-16, -37, 1.5, 0xffffff);
        this.avatarContainer.add(leftEyeHighlight);
        
        const rightEye = this.add.circle(18, -35, 7, eyeColor);
        this.avatarContainer.add(rightEye);
        const rightEyeWhite = this.add.circle(18, -35, 5, 0xffffff);
        this.avatarContainer.add(rightEyeWhite);
        const rightEyePupil = this.add.circle(18, -35, 3, eyeColor);
        this.avatarContainer.add(rightEyePupil);
        const rightEyeHighlight = this.add.circle(20, -37, 1.5, 0xffffff);
        this.avatarContainer.add(rightEyeHighlight);

        // Detailed nose
        const nose = this.add.triangle(0, -25, 0, 0, -5, 12, 5, 12, skinColor);
        nose.setStrokeStyle(2, 0x000000, 0.3);
        this.avatarContainer.add(nose);
        const noseShadow = this.add.ellipse(-2, -20, 3, 5, Phaser.Display.Color.ValueToColor(skinColor).darken(20).color);
        this.avatarContainer.add(noseShadow);

        // Detailed mouth
        const mouth = this.add.ellipse(0, -12, 18, 10, 0xff6b6b);
        this.avatarContainer.add(mouth);
        const teeth = this.add.rectangle(0, -12, 14, 5, 0xffffff);
        this.avatarContainer.add(teeth);
        const tongue = this.add.ellipse(0, -10, 10, 6, 0xff4757);
        this.avatarContainer.add(tongue);

        // Accessory - Sunglasses
        const glasses = this.add.rectangle(0, -35, 50, 20, 0x1a1a1a);
        glasses.setStrokeStyle(2, accessoryColor, 0.8);
        this.avatarContainer.add(glasses);
        const leftLens = this.add.ellipse(-15, -35, 18, 15, 0x2c3e50);
        leftLens.setAlpha(0.6);
        this.avatarContainer.add(leftLens);
        const rightLens = this.add.ellipse(15, -35, 18, 15, 0x2c3e50);
        rightLens.setAlpha(0.6);
        this.avatarContainer.add(rightLens);
    }

    createCustomizationUI() {
        const leftPanelX = 100;
        const rightPanelX = this.scale.width - 100;
        const startY = 120;
        const spacing = 60;

        // Left panel - Colors
        this.add.bitmapText(leftPanelX, startY - 30, "pixelfont", "COLORS", 20)
            .setOrigin(0.5, 0.5).setTint(0xffffff);

        // Hair Color
        this.createColorButton(leftPanelX, startY, "Hair", this.avatarConfig.hairColor, () => {
            this.cycleColor('hairColor', [
                0xff6b35, 0xffd93d, 0x6bcf7f, 0x4ecdc4, 0x45b7d1, 
                0x96ceb4, 0xffeaa7, 0xdda15e, 0x8b4513, 0x000000
            ]);
        });

        // Skin Color
        this.createColorButton(leftPanelX, startY + spacing, "Skin", this.avatarConfig.skinColor, () => {
            this.cycleColor('skinColor', [
                0xffdbac, 0xf4c2a1, 0xe6ac8f, 0xd4a574, 0xc68642,
                0x8d5524, 0x654321, 0x4a3728
            ]);
        });

        // Shirt Color
        this.createColorButton(leftPanelX, startY + spacing * 2, "Shirt", this.avatarConfig.shirtColor, () => {
            this.cycleColor('shirtColor', [
                0x4a90e2, 0xe74c3c, 0x2ecc71, 0xf39c12, 0x9b59b6,
                0x1abc9c, 0x34495e, 0xe67e22, 0x95a5a6, 0xffffff
            ]);
        });

        // Pants Color
        this.createColorButton(leftPanelX, startY + spacing * 3, "Pants", this.avatarConfig.pantsColor, () => {
            this.cycleColor('pantsColor', [
                0x2c3e50, 0x34495e, 0x1a1a1a, 0x8b4513, 0x2d5016,
                0x1e3a5f, 0x4a2c2a, 0x3d2817
            ]);
        });

        // Right panel - Styles
        this.add.bitmapText(rightPanelX, startY - 30, "pixelfont", "STYLES", 20)
            .setOrigin(0.5, 0.5).setTint(0xffffff);

        // Avatar Type
        this.createStyleButton(rightPanelX, startY, "Avatar", ["Simple", "Complex 1", "Complex 2"], () => {
            this.avatarConfig.avatarType = (this.avatarConfig.avatarType + 1) % 3;
            this.drawAvatar();
            if (this.avatarTypeButton && this.avatarTypeButton.styleText) {
                this.avatarTypeButton.styleText.setText(this.avatarTypeButton.options[this.avatarConfig.avatarType]);
            }
        });

        // Hair Style
        this.createStyleButton(rightPanelX, startY + spacing, "Hair Style", ["Short", "Medium", "Long"], () => {
            this.avatarConfig.hairStyle = (this.avatarConfig.hairStyle + 1) % 3;
            this.drawAvatar();
            if (this.hairStyleButton && this.hairStyleButton.styleText) {
                this.hairStyleButton.styleText.setText(this.hairStyleButton.options[this.avatarConfig.hairStyle]);
            }
        });

        // Back to Menu button
        const menuBtn = this.add.rectangle(
            this.scale.width - 100,
            this.scale.height - 30,
            150,
            40,
            0x3498db
        ).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.cameras.main.fadeOut(300, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start("MenuScene");
            });
        })
        .on('pointerover', () => {
            menuBtn.setFillStyle(0x2980b9);
            this.tweens.add({
                targets: menuBtn,
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 100,
                ease: 'Back.easeOut'
            });
        })
        .on('pointerout', () => {
            menuBtn.setFillStyle(0x3498db);
            this.tweens.add({
                targets: menuBtn,
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });

        this.add.bitmapText(
            this.scale.width - 100,
            this.scale.height - 30,
            "pixelfont",
            "MENU",
            18
        ).setOrigin(0.5, 0.5);

        // Reset button
        const resetBtn = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height - 60,
            200,
            40,
            0xe74c3c
        ).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.resetAvatar();
        })
        .on('pointerover', () => {
            resetBtn.setFillStyle(0xc0392b);
        })
        .on('pointerout', () => {
            resetBtn.setFillStyle(0xe74c3c);
        });

        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 60,
            "pixelfont",
            "RESET",
            18
        ).setOrigin(0.5, 0.5);
    }

    createColorButton(x, y, label, currentColor, callback) {
        // Label
        this.add.bitmapText(x - 60, y, "pixelfont", label, 16)
            .setOrigin(1, 0.5).setTint(0xcccccc);

        // Color button
        const button = this.add.circle(x + 20, y, 20, currentColor)
            .setInteractive({ useHandCursor: true })
            .setStrokeStyle(2, 0xffffff, 0.8)
            .on('pointerdown', () => {
                callback();
                // Click animation
                this.tweens.add({
                    targets: button,
                    scaleX: 1.3,
                    scaleY: 1.3,
                    duration: 100,
                    yoyo: true,
                    ease: 'Back.easeOut'
                });
            })
            .on('pointerover', () => {
                button.setStrokeStyle(3, 0xffff00, 1);
            })
            .on('pointerout', () => {
                button.setStrokeStyle(2, 0xffffff, 0.8);
            });

        // Store reference to update color - capitalize first letter to match cycleColor format
        const keyName = label.charAt(0).toLowerCase() + label.slice(1);
        this[keyName + 'Button'] = button;
    }

    createStyleButton(x, y, label, options, callback) {
        // Label
        this.add.bitmapText(x - 60, y, "pixelfont", label, 16)
            .setOrigin(1, 0.5).setTint(0xcccccc);

        // Style button
        const button = this.add.rectangle(x + 20, y, 100, 30, 0x3498db)
            .setInteractive({ useHandCursor: true })
            .setStrokeStyle(2, 0xffffff, 0.8)
            .on('pointerdown', () => {
                callback();
                // Click animation
                this.tweens.add({
                    targets: button,
                    scaleX: 0.9,
                    scaleY: 0.9,
                    duration: 100,
                    yoyo: true,
                    ease: 'Back.easeOut'
                });
            })
            .on('pointerover', () => {
                button.setFillStyle(0x2980b9);
            })
            .on('pointerout', () => {
                button.setFillStyle(0x3498db);
            });

        // Style text (will be updated)
        let initialIndex = 0;
        if (label === "Avatar") {
            initialIndex = this.avatarConfig.avatarType;
        } else if (label === "Hair Style") {
            initialIndex = this.avatarConfig.hairStyle;
        }
        const styleText = this.add.bitmapText(x + 20, y, "pixelfont", options[initialIndex], 14)
            .setOrigin(0.5, 0.5);

        // Store reference
        button.styleText = styleText;
        button.options = options;
        if (label === "Avatar") {
            this.avatarTypeButton = button;
        } else if (label === "Hair Style") {
            this.hairStyleButton = button;
        }
    }

    cycleColor(key, colorArray) {
        const currentIndex = colorArray.indexOf(this.avatarConfig[key]);
        const nextIndex = (currentIndex + 1) % colorArray.length;
        this.avatarConfig[key] = colorArray[nextIndex];
        this.drawAvatar();
        
        // Update button color - match the format used in createColorButton
        const keyName = key.replace('Color', '');
        const buttonKey = keyName.charAt(0).toLowerCase() + keyName.slice(1) + 'Button';
        if (this[buttonKey]) {
            this[buttonKey].setFillStyle(this.avatarConfig[key]);
        }
    }

    resetAvatar() {
        this.avatarConfig = {
            avatarType: 0,
            hairColor: 0xff6b35,
            skinColor: 0xffdbac,
            shirtColor: 0x4a90e2,
            pantsColor: 0x2c3e50,
            hairStyle: 0,
            eyeColor: 0x000000,
            accessoryColor: 0xffd700
        };
        this.drawAvatar();
        
        // Update buttons
        if (this.hairButton) this.hairButton.setFillStyle(this.avatarConfig.hairColor);
        if (this.skinButton) this.skinButton.setFillStyle(this.avatarConfig.skinColor);
        if (this.shirtButton) this.shirtButton.setFillStyle(this.avatarConfig.shirtColor);
        if (this.pantsButton) this.pantsButton.setFillStyle(this.avatarConfig.pantsColor);
        if (this.avatarTypeButton) {
            this.avatarTypeButton.styleText.setText(this.avatarTypeButton.options[this.avatarConfig.avatarType]);
        }
        if (this.hairStyleButton) {
            this.hairStyleButton.styleText.setText(this.hairStyleButton.options[this.avatarConfig.hairStyle]);
        }
    }
}

