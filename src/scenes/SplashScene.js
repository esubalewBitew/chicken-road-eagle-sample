import { Scene } from "phaser";

export class SplashScene extends Scene {

    constructor() {
        super("SplashScene");
    }

    init() {
        this.cameras.main.fadeIn(1000, 0, 0, 0);   
    }

    create() {
        // Check if logo exists, if not create a placeholder
        let logo;
        if (this.textures.exists("logo")) {
            logo = this.add.image(this.scale.width / 2, this.scale.height / 2, "logo");
            const fx = logo.postFX.addShine(1, .2, 5);
        } else {
            // Create a placeholder if logo doesn't exist
            logo = this.add.rectangle(
                this.scale.width / 2, 
                this.scale.height / 2, 
                200, 
                100, 
                0x3498db
            );
            const logoText = this.add.bitmapText(
                this.scale.width / 2,
                this.scale.height / 2,
                "pixelfont",
                "PHASER\nGAME",
                32
            ).setOrigin(0.5, 0.5);
        }
        
        this.time.addEvent({
            delay: 2000,
            callback: () => {
                const main_camera = this.cameras.main.fadeOut(1000, 0, 0, 0);
                // Fadeout complete
                main_camera.once("camerafadeoutcomplete", () => {
                    this.scene.start("MenuScene");
                });
            }
        });
    }

}