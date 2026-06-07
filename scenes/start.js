class Start extends Phaser.Scene {
    constructor() {
        super('Start');

        this.BASE_PORTRAIT = { width: 1080, height: 1920 };
        this.BASE_LANDSCAPE = { width: 1920, height: 1080 };

        this.LAYOUT_PORTRAIT = {
            background: { x: 540, y: 960, scale: 1.5, alpha: 1 },
            logo: { x: 180, y: 120, scale: 0.6, depth: 10, alpha: 1 },

            blue_car: { x: 200, y: 1020, scale: 1.1 },
            red_car: { x: 540, y: 1022, scale: 1.1 },
            green_car: { x: 890, y: 1020, scale: 1.1 },
            blue_car_shadow: { x: 205, y: 984, scale: 1.05 },
            red_car_shadow: { x: 535, y: 958, scale: 1.05 },
            green_car_shadow: { x: 890, y: 966, scale: 1.05 },

            bird: { x: 220, y: 640, scale: 1.2, depth: 1 },
            king: { x: 540, y: 640, scale: 1.2, depth: 1 },
            wags: { x: 870, y: 640, scale: 1.2, depth: 1 },

            select_BLUE: { x: 142, y: 1160, scale: 1.8, depth: 1 },
            select_RED: { x: 535, y: 1160, scale: 1.8, depth: 1 },
            select_GREEN: { x: 942, y: 1160, scale: 1.8, depth: 1 },

            textContainer: { x: 540, y: 324, scale: 1, depth: 1 },
            textback_box: { x: 0, y: 0, scale: 1.25, depth: 1 },
            text___chose_your_racer_: { x: 0, y: 6, scale: 1.35, depth: 1 },
            text___is_about_the_begin: { x: 0, y: 66, scale: 1.15, depth: 1 },
            text___the_royal_race: { x: 0, y: -54, scale: 1.15, depth: 1 },
        };

        this.LAYOUT_LANDSCAPE = {
            background: { x: 960, y: 740, scale: 1.3, alpha: 1 },

            blue_car: { x: 594, y: 800, scale: 1.15 },
            red_car: { x: 960, y: 805, scale: 1.15 },
            green_car: { x: 1332, y: 800, scale: 1.15 },
            red_car_shadow: { x: 956, y: 738, scale: 1.1 },
            green_car_shadow: { x: 1320, y: 754, scale: 1.1 },
            blue_car_shadow: { x: 608, y: 756, scale: 1.1 },

            logo: { x: 180, y: 120, scale: 0.6, depth: 10, alpha: 1 },

            bird: { x: 600, y: 445, scale: 1, depth: 1 },
            king: { x: 960, y: 445, scale: 1, depth: 1 },
            wags: { x: 1304, y: 445, scale: 1, depth: 1 },

            select_BLUE: { x: 540, y: 890, scale: 1.8, depth: 1 },
            select_RED: { x: 960, y: 890, scale: 1.8, depth: 1 },
            select_GREEN: { x: 1380, y: 890, scale: 1.8, depth: 1 },

            textContainer: { x: 960, y: 200, scale: 1, depth: 1 },
            textback_box: { x: 0, y: 0, scale: 1, depth: 1 },
            text___chose_your_racer_: { x: 0, y: 10, scale: 1.55, depth: 1 },
            text___is_about_the_begin: { x: 0, y: 56, scale: 1.15, depth: 1 },
            text___the_royal_race: { x: 0, y: -40, scale: 1.15, depth: 1 },
        }
    }

    preload() {
        this.loadAllTheAssets();
    }

    create() {
        // this.scene.start('End')
        this.lastHint = null;

        this.bgm = this.sound.add('bgm_v01_loop', { loop: true, volume: 0.5 });
        this.bgm.play();
        this.buttonClick = this.sound.add('button_click');

        this.createUI();
        this.transitionToStart();
        this.onOrientationChange();

        [this.blue_car, this.red_car, this.green_car].forEach(car => this.playIdle(car));

        this.startChoiceVisible = false;
        this.textAnimations();
        this.createHandPointer();

        this.events.on('shutdown', this.shutdown, this);
    }

    playIdle(car) {
        if (!car) return;
        this.tweens.killTweensOf(car);

        car.idleTween = this.tweens.add({
            targets: car,
            // y: '+=0.9',
            scaleY: '+=0.012',
            duration: 130 + Math.random() * 30,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    activeSelects() {
        let lables = ["RED", "BLUE", "GREEN"];

        lables.forEach((l) => {
            let key = "select_" + l;
            if (this[key]) {
                this[key].setInteractive();
                this[key].on('pointerdown', () => {
                    this.buttonClick.play();
                    this.bgm.stop();
                    this.handPointer.setVisible(false);
                    this.tweens.add({
                        targets: this[key],
                        scale: { from: this[key].scale, to: this[key].scale * 0.9 },
                        duration: 150,
                        ease: 'Linear',
                        yoyo: true,
                    });
                    this.transitionToGame(l);
                });
            }
        });
    }


    textAnimations() {
        const isLandscape = this.scale.width > this.scale.height;
        const layout = isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;
        const layoutScale = this.currentLayoutScale || 1;

        let tweenConfigForSelect = [
            {
                targets: [this.bird, this.king, this.wags],
                alpha: 1,
                scale: layout.bird.scale * layoutScale,
                duration: 300,
                ease: 'Power2',
                onComplete: () => {
                    this.king.setAlpha(1)
                    this.bird.setAlpha(1)
                    this.wags.setAlpha(1)
                }
            },
            {
                targets: [this.select_BLUE, this.select_RED, this.select_GREEN],
                alpha: { from: 0, to: 1 },
                scale: layout.select_BLUE.scale * layoutScale,
                duration: 350,
                ease: 'Power2',
                onStart: () => {
                    this.activeSelects();
                    this.select_RED.setScale(0);
                    this.select_GREEN.setScale(0);
                    this.select_BLUE.setScale(0);
                },
                onComplete: () => {
                    this.select_BLUE.setAlpha(1)
                    this.select_GREEN.setAlpha(1)
                    this.select_RED.setAlpha(1);
                    this.startChoiceVisible = true;
                    this.startHandPointerTimer();
                    this.restartSelectPulse();
                }
            },
        ]

        this.time.delayedCall(200, () => {
            this.tweens.add({
                targets: [this.textContainer, this.textback_box],
                alpha: 1,
                duration: 250,
                ease: 'Power2',
                delay: 100,
                onComplete: () => {
                    this.textback_box.setAlpha(1);
                    this.tweens.chain({
                        tweens: [
                            {
                                targets: [this.text___the_royal_race, this.text___is_about_the_begin],
                                alpha: { from: 0, to: 1 },
                                scale: layout.text___the_royal_race.scale,
                                duration: 250,
                                ease: 'Power2',
                                hold: 350,
                                // delay: this.tweens.stagger(200),
                                onStart: () => {
                                    this.text___the_royal_race.setAlpha(0);
                                    this.text___is_about_the_begin.setAlpha(0);
                                }
                            },
                            {
                                targets: [this.text___the_royal_race, this.text___is_about_the_begin],
                                alpha: 0,
                                duration: 250,
                                ease: 'Power2',
                                onComplete: () => {
                                    this.text___the_royal_race.setAlpha(0);
                                    this.text___is_about_the_begin.setAlpha(0);
                                }
                            },
                            {
                                targets: [this.text___chose_your_racer_],
                                alpha: { from: 0, to: 1 },
                                scale: layout.text___chose_your_racer_.scale,
                                duration: 350,
                                ease: 'Power2',
                                onStart: () => {
                                    this.text___chose_your_racer_.setAlpha(0);
                                    this.tweens.add(tweenConfigForSelect[0]);
                                    this.tweens.add(tweenConfigForSelect[1]);
                                },
                                onComplete: () => {
                                    this.text___chose_your_racer_.setAlpha(1);
                                }
                            },
                        ],
                        persist: false,
                    });
                }
            });
        });
    }

    createHandPointer() {
        this.idleTimer = null;

        if (!this.anims.exists("hand_pointer_tap")) {
            this.anims.create({
                key: "hand_pointer_tap",
                frames: Array.from({ length: 11 }, (_, i) => ({ key: `hand_${String(i).padStart(3, "0")}` })),
                frameRate: 18,
                repeat: 0
            });
        }

        this.handPointer = this.add.sprite(0, 0, "hand_000");
        const isLandscape = this.scale.width > this.scale.height;
        const layoutScale = this.currentLayoutScale || 1;
        this.handPointer
            .setOrigin(0, 0)
            .setDepth(9999)
            .setVisible(false)
            .setScale((isLandscape ? 0.5 : 0.6) * layoutScale);
        this.isHintPlaying = false;
        this.currentHintTarget = null;
        this.handPointerLayoutTimer = null;

    }

    startHandPointerTimer() {
        this.time.delayedCall(4000, () => {
            this.startIdleTimer();
        })
    }

    startIdleTimer() {
        this.idleTimer = this.time.delayedCall(3000, this.triggerHandAnimation, [], this);
    }

    resetIdleTimer() {
        if (this.idleTimer) {
            this.idleTimer.remove();
            this.idleTimer.destroy();
            this.idleTimer = null;
        }
        this.startIdleTimer();
    }

    getClampedHandPointerPosition(x, y) {
        if (!this.handPointer) return { x, y };

        const padding = 8;
        const maxX = Math.max(padding, this.scale.width - this.handPointer.displayWidth - padding);
        const maxY = Math.max(padding, this.scale.height - this.handPointer.displayHeight - padding);

        return {
            x: Phaser.Math.Clamp(x, padding, maxX),
            y: Phaser.Math.Clamp(y, padding, maxY),
        };
    }

    syncHandPointerForLayoutChange() {
        if (!this.handPointer) return;

        this.tweens.killTweensOf(this.handPointer);
        if (this.handPointerLayoutTimer) {
            this.handPointerLayoutTimer.remove();
            this.handPointerLayoutTimer.destroy();
            this.handPointerLayoutTimer = null;
        }

        if (!this.currentHintTarget || (!this.handPointer.visible && !this.isHintPlaying)) {
            return;
        }

        const pointing = this[this.currentHintTarget];
        if (!pointing) {
            this.handPointer.setVisible(false);
            this.isHintPlaying = false;
            return;
        }

        const endPosition = this.getHandPointerEndPosition(pointing);
        this.handPointer.setPosition(endPosition.x, endPosition.y);
        this.handPointer.setVisible(true);
        this.isHintPlaying = true;

        this.handPointerLayoutTimer = this.time.delayedCall(650, () => {
            this.handPointer.setVisible(false);
            this.isHintPlaying = false;
            this.currentHintTarget = null;
            this.handPointerLayoutTimer = null;
            if (this.startChoiceVisible) {
                this.resetIdleTimer();
            }
        });
    }

    getHandPointerEndPosition(pointing) {
        const isLandscape = this.scale.width > this.scale.height;
        const layoutScale = this.currentLayoutScale || 1;
        let dw = -50 * layoutScale;
        let dh = -50 * layoutScale;

        if (!isLandscape) {
            dw = -55 * layoutScale;
            dh = -50 * layoutScale;
        }

        return this.getClampedHandPointerPosition(pointing.x + dw, pointing.y + dh);
    }

    triggerHandAnimation() {
        if (this.isHintPlaying) return;

        this.isHintPlaying = true;
        const isLandscape = this.scale.width > this.scale.height;
        let selects = ["select_RED", "select_BLUE", "select_GREEN"];

        if (selects.length > 0) {
            let newValue;
            do {
                newValue = Phaser.Utils.Array.GetRandom(selects);
            } while (newValue === this.lastHint);

            this.lastHint = newValue;
            this.currentHintTarget = newValue;
            const pointing = this[newValue];

            const sw = 100;
            const sh = 150;
            const layoutScale = this.currentLayoutScale || 1;
            const startPosition = this.getClampedHandPointerPosition(
                pointing.x + sw * layoutScale,
                pointing.y + sh * layoutScale
            );
            this.handPointer.setPosition(startPosition.x, startPosition.y);

            if (pointing) {
                const endPosition = this.getHandPointerEndPosition(pointing);
                this.handPointer.setVisible(true);
                this.tweens.add({
                    targets: this.handPointer,
                    x: endPosition.x,
                    y: endPosition.y,
                    duration: 500,
                    ease: 'Sine.easeInOut',
                    onComplete: () => {
                        this.handPointer.play('hand_pointer_tap');
                        this.time.delayedCall(550, () => {
                            this.handPointer.setVisible(false);
                            this.isHintPlaying = false;
                            this.currentHintTarget = null;
                            this.resetIdleTimer();
                        });
                    }
                });
            }
        }
    }



    transitionToStart() {
        this.cameras.main.fadeIn(300, 0, 0, 0);
    }
    transitionToGame(car) {
        // gloable variables
        this.lastHint = null;
        this.idleTimer = null;
        this.isHintPlaying = null;

        this.cameras.main.fadeOut(250, 0, 0, 0, (camera, progress) => {
            if (progress === 1) {
                this.scene.transition({
                    target: 'Game',
                    duration: 5,
                    data: {
                        selectCar: car
                    },
                });
            }
        });
    }

    createUI() {
        this.background = this.add.image(0, 0, 'background').setOrigin(0.5);

        this.blue_car_shadow = this.add.image(0, 0, 'blue_car_shadow').setOrigin(0.5);
        this.red_car_shadow = this.add.image(0, 0, 'red_car_shadow').setOrigin(0.5);
        this.green_car_shadow = this.add.image(0, 0, 'green_car_shadow').setOrigin(0.5);
        this.blue_car = this.add.image(0, 0, 'blue_car_f').setOrigin(0.5, 1);
        this.red_car = this.add.image(0, 0, 'red_car_f').setOrigin(0.5, 1);
        this.green_car = this.add.image(0, 0, 'green_car_f').setOrigin(0.5, 1);

        this.logo = this.add.image(0, 0, 'logo').setOrigin(0.5);

        this.textContainer = this.add.container();

        this.textback_box = this.add.image(0, 0, 'textback_box').setOrigin(0.5).setAlpha(0);
        this.text___chose_your_racer_ = this.add.image(0, 0, 'text___chose_your_racer_').setOrigin(0.5).setAlpha(0);
        this.text___is_about_the_begin = this.add.image(0, 0, 'text___is_about_the_begin').setOrigin(0.5).setAlpha(0);
        this.text___the_royal_race = this.add.image(0, 0, 'text___the_royal_race').setOrigin(0.5).setAlpha(0);
        this.textContainer.add([this.textback_box, this.text___chose_your_racer_, this.text___is_about_the_begin, this.text___the_royal_race]);

        this.bird = this.add.image(0, 0, 'bird').setOrigin(0.5).setAlpha(0);
        this.king = this.add.image(0, 0, 'king').setOrigin(0.5).setAlpha(0);
        this.wags = this.add.image(0, 0, 'wags').setOrigin(0.5).setAlpha(0);

        this.select_RED = this.add.image(0, 0, 'select').setOrigin(0.5).setAlpha(0);
        this.select_GREEN = this.add.image(0, 0, 'select').setOrigin(0.5).setAlpha(0);
        this.select_BLUE = this.add.image(0, 0, 'select').setOrigin(0.5).setAlpha(0);
    }

    onOrientationChange() {
        this.reflowForResize({
            width: window.innerWidth || this.scale.width,
            height: window.innerHeight || this.scale.height,
        });
        this.scale.on('resize', (gameSize) => {
            this.reflowForResize({
                width: window.innerWidth || gameSize.width || this.scale.width,
                height: window.innerHeight || gameSize.height || this.scale.height,
            });
        });
    }

    reflowForResize(gameSize = { width: this.scale.width, height: this.scale.height }) {
        const isLandscape = gameSize.width > gameSize.height;
        const layout = isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;
        const baseSize = isLandscape ? this.BASE_LANDSCAPE : this.BASE_PORTRAIT;
        const layoutScale = Math.min(gameSize.width / baseSize.width, gameSize.height / baseSize.height);
        const offsetX = (gameSize.width - baseSize.width * layoutScale) / 2;
        const offsetY = (gameSize.height - baseSize.height * layoutScale) / 2;

        this.currentLayoutScale = layoutScale;
        this.currentStartLayout = layout;

        const applyResponsiveLayout = (target, item) => {
            const x = offsetX + item.x * layoutScale;
            const y = offsetY + item.y * layoutScale;
            const scale = item.scale !== undefined ? item.scale * layoutScale : undefined;

            target.setPosition(x, y).setRotation(item.r || 0);
            if (scale !== undefined) target.setScale(scale);
            if (item.alpha !== undefined) target.setAlpha(item.alpha);
            if (item.depth) target.setDepth(item.depth);

            return scale;
        };

        const fitBackgroundToScreen = () => {
            if (!this.background || !this.background.texture) return;

            const source = this.background.texture.getSourceImage();
            const scale = Math.max(gameSize.width / source.width, gameSize.height / source.height);

            this.background
                .setPosition(gameSize.width / 2, gameSize.height / 2)
                .setScale(scale)
                .setAlpha(layout.background.alpha);
        };

        for (const key in layout) {
            if (this[key] && layout.hasOwnProperty(key)) {
                if (key === 'background') {
                    fitBackgroundToScreen();
                }
                else if (key === 'textContainer') {
                    applyResponsiveLayout(this[key], layout[key]);
                }
                else if (['textback_box', 'text___chose_your_racer_', 'text___is_about_the_begin', 'text___the_royal_race'].includes(key)) {
                    const { x, y, scale, alpha, depth, r } = layout[key];
                    this[key].setPosition(x, y).setRotation(r || 0);
                    if (scale) this[key].setScale(scale);
                    if (alpha !== undefined) this[key].setAlpha(alpha);
                    if (depth) this[key].setDepth(depth);

                    if (key === 'textback_box') {
                        this[key].setScale(scale * 2.5, scale)
                    }
                }
                else if (['green_car', 'red_car', 'blue_car'].includes(key)) {
                    if (this[key].idleTween) {
                        this[key].idleTween.stop();
                    }
                    applyResponsiveLayout(this[key], layout[key]);
                }
                else {
                    const scale = applyResponsiveLayout(this[key], layout[key]);

                }
            }
        }
        if (this.handPointer) {
            this.handPointer.setScale((isLandscape ? 0.5 : 0.6) * layoutScale);
        }
        [this.blue_car, this.red_car, this.green_car].forEach(car => this.playIdle(car));
        this.syncChoiceLayoutAfterResize();
        this.syncHandPointerForLayoutChange();
    }

    syncChoiceLayoutAfterResize() {
        if (!this.startChoiceVisible) return;

        const layout = this.currentStartLayout;
        const layoutScale = this.currentLayoutScale || 1;
        const animatedTargets = [
            this.bird,
            this.king,
            this.wags,
            this.select_BLUE,
            this.select_RED,
            this.select_GREEN,
            this.textContainer,
            this.textback_box,
            this.text___chose_your_racer_,
            this.text___is_about_the_begin,
            this.text___the_royal_race,
            this.handPointer,
        ].filter(Boolean);

        this.tweens.killTweensOf(animatedTargets);

        this.bird.setAlpha(1);
        this.king.setAlpha(1);
        this.wags.setAlpha(1);
        this.select_BLUE.setAlpha(1);
        this.select_RED.setAlpha(1);
        this.select_GREEN.setAlpha(1);
        this.textContainer.setAlpha(1);
        this.textback_box.setAlpha(1);
        this.text___chose_your_racer_.setAlpha(1);
        this.text___is_about_the_begin.setAlpha(0);
        this.text___the_royal_race.setAlpha(0);

        this.bird.setScale(layout.bird.scale * layoutScale);
        this.king.setScale(layout.king.scale * layoutScale);
        this.wags.setScale(layout.wags.scale * layoutScale);
        this.select_BLUE.setScale(layout.select_BLUE.scale * layoutScale);
        this.select_RED.setScale(layout.select_RED.scale * layoutScale);
        this.select_GREEN.setScale(layout.select_GREEN.scale * layoutScale);
        this.restartSelectPulse();
    }

    restartSelectPulse() {
        if (!this.select_BLUE || !this.select_RED || !this.select_GREEN) return;

        const layout = this.currentStartLayout || (this.scale.width > this.scale.height ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT);
        const layoutScale = this.currentLayoutScale || 1;
        const baseScale = layout.select_BLUE.scale * layoutScale;
        const selects = [this.select_BLUE, this.select_RED, this.select_GREEN];

        this.tweens.killTweensOf(selects);
        selects.forEach((select) => select.setScale(baseScale));

        this.tweens.add({
            targets: selects,
            scale: { from: baseScale, to: baseScale * 1.1 },
            duration: 1000,
            ease: 'Linear',
            yoyo: true,
            repeat: -1,
        });
    }
    shutdown() {
        if (this.time) {
            this.time.removeAllEvents();
        }
        if (this.tweens) {
            this.tweens.killAll();
        }
        if (this.input) {
            this.input.removeAllListeners();
        }
    }

    loadAllTheAssets() {
        const startOnly = this.scene.key === 'Start';
        const startAssetKeys = new Set([
            'logo',
            'hand_000',
            'hand_001',
            'hand_002',
            'hand_003',
            'hand_004',
            'hand_005',
            'hand_006',
            'hand_007',
            'hand_008',
            'hand_009',
            'hand_010',
            'select',
            'text___chose_your_racer_',
            'text___is_about_the_begin',
            'text___the_royal_race',
            'bird',
            'king',
            'textback_box',
            'wags',
            'background',
            'blue_car_shadow',
            'blue_car_f',
            'green_car_shadow',
            'green_car_f',
            'red_car_shadow',
            'red_car_f',
        ]);
        const startSfxKeys = new Set([
            'bgm_v01_loop',
            'bgm_v02_loop',
            'button_click',
            'valid_card',
            'invalid_card',
            'applause_cheering',
            'confetti',
            'game_success_win',
            'race_countdown_01',
            'win_game_level_98',
            'car_engine_loop',
            'car_engine_revving',
            'game_fail',
        ]);

        const assets = [
            { key: 'logo', path: 'assets/logo.png' },
            { key: 'play_button', path: 'assets/play_button.png' },
            { key: 'back_card_', path: 'assets/Cards/Back_Card_.png' },
            { key: 'clubs_10', path: 'assets/Cards/Clubs-10.png' },
            { key: 'clubs_j', path: 'assets/Cards/Clubs-J.png' },
            { key: 'clubs_4', path: 'assets/Cards/Clubs-4.png' },
            { key: 'clubs_5', path: 'assets/Cards/Clubs-5.png' },
            { key: 'clubs_8', path: 'assets/Cards/Clubs-8.png' },
            { key: 'clubs_9', path: 'assets/Cards/Clubs-9.png' },
            { key: 'clubs_q', path: 'assets/Cards/Clubs-Q.png' },
            { key: 'diamonds_2', path: 'assets/Cards/Diamonds-2.png' },
            { key: 'diamonds_5', path: 'assets/Cards/Diamonds-5.png' },
            { key: 'diamonds_7', path: 'assets/Cards/Diamonds-7.png' },
            { key: 'diamonds_9', path: 'assets/Cards/Diamonds-9.png' },
            { key: 'diamonds_10', path: 'assets/Cards/Diamonds-10.png' },
            { key: 'diamonds_j', path: 'assets/Cards/Diamonds-J.png' },
            { key: 'diamonds_q', path: 'assets/Cards/Diamonds-Q.png' },
            { key: 'heart_3', path: 'assets/Cards/Heart-3.png' },
            { key: 'heart_4', path: 'assets/Cards/Heart-4.png' },
            { key: 'heart_8', path: 'assets/Cards/Heart-8.png' },
            { key: 'heart_9', path: 'assets/Cards/Heart-9.png' },
            { key: 'heart_10', path: 'assets/Cards/Heart-10.png' },
            { key: 'heart_j', path: 'assets/Cards/Heart-J.png' },
            { key: 'heart_k', path: 'assets/Cards/Heart-K.png' },
            { key: 'spades_10', path: 'assets/Cards/Spades-10.png' },
            { key: 'spades_7', path: 'assets/Cards/Spades-7.png' },
            { key: 'spades_j2', path: 'assets/Cards/Spades_J2.png' },
            { key: 'spades_2', path: 'assets/Cards/Spades_2.png' },
            { key: 'spades_6', path: 'assets/Cards/Spades_6.png' },
            { key: 'spades_a', path: 'assets/Cards/Spades_A.png' },
            { key: 'spades_j', path: 'assets/Cards/Spades_J.png' },
            { key: 'spades_j2', path: 'assets/Cards/Spades_J2.png' },
            { key: 'smoke_puff_01', path: 'assets/Gameplay screen/smoke puff 01.png' },
            { key: 'bg_bottom', path: 'assets/Gameplay screen/BG bottom.png' },
            { key: 'bg_top_copy', path: 'assets/Gameplay screen/BG top copy.png' },
            { key: 'blue_car', path: 'assets/Gameplay screen/BLue car.png' },
            { key: 'finish_line', path: 'assets/Gameplay screen/Finish line.png' },
            { key: 'green_car', path: 'assets/Gameplay screen/Green car.png' },
            { key: 'red_car', path: 'assets/Gameplay screen/Red car.png' },
            { key: 'road_lanes', path: 'assets/Gameplay screen/Road lanes.png' },
            { key: 'talon', path: 'assets/Gameplay screen/Talon.png' },
            { key: 'top_right_extras', path: 'assets/Gameplay screen/Top Right extras.png' },
            { key: 'top_left_extras', path: 'assets/Gameplay screen/Top left extras.png' },
            { key: 'bottom_left_extras', path: 'assets/Gameplay screen/bottom left extras.png' },
            { key: 'bottom_right_extras', path: 'assets/Gameplay screen/bottom right extras.png' },
            { key: 'final_chest', path: 'assets/Gameplay screen/final chest.png' },
            { key: 'gold_podium', path: 'assets/Gameplay screen/gold podium.png' },
            { key: 'one', path: 'assets/Gameplay screen/one.png' },
            { key: 'three', path: 'assets/Gameplay screen/three.png' },
            { key: 'two', path: 'assets/Gameplay screen/two.png' },
            { key: 'bg_godrays', path: 'assets/Generic VFX/BG Godrays.png' },
            { key: 'confetti_particle_01', path: 'assets/Generic VFX/Confetti particle_01.png' },
            { key: 'confetti_particle_02', path: 'assets/Generic VFX/Confetti particle_02.png' },
            { key: 'confetti_particle_03', path: 'assets/Generic VFX/Confetti particle_03.png' },
            { key: 'confetti_particle_04', path: 'assets/Generic VFX/Confetti particle_04.png' },
            { key: 'confetti_particle_05', path: 'assets/Generic VFX/Confetti particle_05.png' },
            { key: 'confetti_particle_06', path: 'assets/Generic VFX/Confetti particle_06.png' },
            { key: 'confetti_particle_07', path: 'assets/Generic VFX/Confetti particle_07.png' },
            { key: 'glow_02', path: 'assets/Generic VFX/glow 02.png' },
            { key: 'glow_lines_', path: 'assets/Generic VFX/glow lines_.png' },
            { key: 'hand_000', path: 'assets/hand/hand-000.png' },
            { key: 'hand_001', path: 'assets/hand/hand-001.png' },
            { key: 'hand_002', path: 'assets/hand/hand-002.png' },
            { key: 'hand_003', path: 'assets/hand/hand-003.png' },
            { key: 'hand_004', path: 'assets/hand/hand-004.png' },
            { key: 'hand_005', path: 'assets/hand/hand-005.png' },
            { key: 'hand_006', path: 'assets/hand/hand-006.png' },
            { key: 'hand_007', path: 'assets/hand/hand-007.png' },
            { key: 'hand_008', path: 'assets/hand/hand-008.png' },
            { key: 'hand_009', path: 'assets/hand/hand-009.png' },
            { key: 'hand_010', path: 'assets/hand/hand-010.png' },
            { key: 'select', path: 'assets/Start screen/Select.png' },
            { key: 'text___chose_your_racer_', path: 'assets/Start screen/TEXT - chose your racer!.png' },
            { key: 'text___is_about_the_begin', path: 'assets/Start screen/TEXT - is about the begin.png' },
            { key: 'text___the_royal_race', path: 'assets/Start screen/TEXT - the royal race.png' },
            { key: 'bird', path: 'assets/Start screen/bird.png' },
            { key: 'king', path: 'assets/Start screen/king.png' },
            { key: 'textback_box', path: 'assets/Start screen/textback box.png' },
            { key: 'wags', path: 'assets/Start screen/wags.png' },

            { key: 'background', path: 'assets/start screen bg/Background.png' },
            {
                key: 'blue_car_shadow',
                path: 'assets/start screen bg/BLue car shadow.png'
            },
            { key: 'blue_car_f', path: 'assets/start screen bg/Blue car.png' },
            {
                key: 'green_car_shadow',
                path: 'assets/start screen bg/Green car shadow.png'
            },
            { key: 'green_car_f', path: 'assets/start screen bg/Green car.png' },
            {
                key: 'red_car_shadow',
                path: 'assets/start screen bg/red car shadow.png'
            },
            { key: 'red_car_f', path: 'assets/start screen bg/Red car.png' },
            {
                key: 'you_pin',
                path: 'assets/You pin.png'
            },
            {
                key: 'oh_no_',
                path: 'assets/TEXT - Oh no! Your racer lost/Oh no!.png'
            },
            {
                key: 'your__racer__lost__',
                path: 'assets/TEXT - Oh no! Your racer lost/Your  Racer  Lost!!.png'
            },
            {
                key: 'out_of_moves_',
                path: 'assets/TEXT - Out of moves! Try again!/Out of moves!.png'
            },
            {
                key: 'try_again_',
                path: 'assets/TEXT - Out of moves! Try again!/Try again!.png'
            },
            {
                key: 'hurray',
                path: 'assets/Hurray.png'
            },
            {
                key: 'you_won_',
                path: 'assets/You Won!.png'
            },

            { key: 'chest_bottom_base', path: 'assets/Endscreen/Chest Bottom base.png' },
            { key: 'chest_frame01', path: 'assets/Endscreen/chest frame01.png' },
            { key: 'chest_frame02', path: 'assets/Endscreen/chest frame02.png' },
            { key: 'chest_frame03', path: 'assets/Endscreen/chest frame03.png' },
            { key: 'chest_frame04', path: 'assets/Endscreen/chest frame04.png' },
            { key: 'coin_pile_inside_chest', path: 'assets/Endscreen/Coin pile inside chest.png' },
            { key: 'coins_around_chest', path: 'assets/Endscreen/Coins around chest.png' },
            { key: 'end_screen_final_image', path: 'assets/Endscreen/End screen Final image.png' },
        ];

        const sfxs = [

            { key: 'bgm_v01_loop', path: 'assets/sfx/loops/BGM V01 loop.mp3' },
            { key: 'bgm_v02_loop', path: 'assets/sfx/loops/BGM V02 loop.mp3' },
            { key: 'button_click', path: 'assets/sfx/button_click.mp3' },
            { key: 'valid_card', path: 'assets/sfx/valid_card.mp3' },
            { key: 'invalid_card', path: 'assets/sfx/invalid_card.mp3' },
            {
                key: 'applause_cheering',
                path: 'assets/sfx/Applause Cheering.mp3'
            },
            { key: 'confetti', path: 'assets/sfx/confetti.mp3' },
            { key: 'game_success_win', path: 'assets/sfx/Game Success Win.wav' },
            {
                key: 'race_countdown_01',
                path: 'assets/sfx/Race countdown 01.mp3'
            },
            {
                key: 'win_game_level_98',
                path: 'assets/sfx/win game level 98.wav'
            },
            {
                key: 'car_engine_loop',
                path: 'assets/sfx/car engine loop.wav'
            },
            {
                key: 'car_engine_revving',
                path: 'assets/sfx/Car Engine Revving.mp3'
            },
            {
                key: 'game_fail',
                path: 'assets/sfx/Game Fail.wav'
            },
        ];

        for (const asset of assets) {
            if (startOnly && !startAssetKeys.has(asset.key)) continue;
            if (startOnly || !this.textures.exists(asset.key)) {
                this.load.image(asset.key, asset.path);
            }
        }

        for (const sfx of sfxs) {
            if (startOnly && !startSfxKeys.has(sfx.key)) continue;
            if (!this.cache.audio.exists(sfx.key)) {
                this.load.audio(sfx.key, sfx.path);
            }
        }
    }
}
