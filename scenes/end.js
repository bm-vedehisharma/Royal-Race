class End extends Phaser.Scene {
    constructor() {
        super('End');

        this.BASE_PORTRAIT = { width: 1080, height: 1920 };
        this.BASE_LANDSCAPE = { width: 1920, height: 1080 };

        this.LAYOUT_PORTRAIT = {
            logo: { x: 540, y: 180, scale: 1, alpha: 1, depth: 50 },
            play_button: { x: 540, y: 1750, scale: 0.6, depth: 2 },
            chest_bottom_base: { x: 540, y: 929, scale: 1.6, depth: 2 },
            chest_frame01: { x: 540, y: 812, scale: 1.6, depth: 3 },
            chest_frame02: { x: 540, y: 778, scale: 1.65, depth: 4 },
            chest_frame03: { x: 540, y: 636, scale: 1.65, depth: 2 },
            chest_frame04: { x: 540, y: 620, scale: 1.65, depth: 2 },
            coin_pile_inside_chest: { x: 513, y: 812, scale: 1.65, depth: 2 },
            coins_around_chest: { x: 540, y: 1018, scale: 1.65, depth: 2 },
            end_screen_final_image: { x: 540, y: 960, scale: 1.9, depth: 1 },
            coin01: { x: 385, y: 235, scale: 1, depth: 1 },
            coin02: { x: 453, y: 232, scale: 1, depth: 1 },
            coin03: { x: 355, y: 221, scale: 1, depth: 1 },
            coin04: { x: 394, y: 272, scale: 1, depth: 1 },
            coin05: { x: 378, y: 316, scale: 1, depth: 1 },
            coin06: { x: 396, y: 200, scale: 1, depth: 1 },
            coin07: { x: 481, y: 173, scale: 1, depth: 1 },
            coin08: { x: 407, y: 176, scale: 1, depth: 1 },
            coin09: { x: 384, y: 143, scale: 1, depth: 1 },
            end_screen_rough_image: { x: 0, y: 0, scale: 1, depth: 1 },
            bg_godrays: { x: 540, y: 960, scale: 0.7, depth: 1 },
            glow: { x: 540, y: 960, scale: 0.7, depth: 1 },
            glow_lines: { x: 540, y: 960, scale: 1, depth: 1 },
        };

        this.LAYOUT_LANDSCAPE = {
            logo: { x: 960, y: 110, scale: 0.75, r: 0, alpha: 1, depth: 50 },
            play_button: { x: 960, y: 900, scale: 0.6, depth: 2 },
            chest_bottom_base: { x: 960, y: 532, scale: 1, depth: 2 },
            chest_frame01: { x: 960, y: 460, scale: 1, depth: 3 },
            chest_frame02: { x: 960, y: 440, scale: 1, depth: 4 },
            chest_frame03: { x: 960, y: 344, scale: 1, depth: 2 },
            chest_frame04: { x: 960, y: 336, scale: 1, depth: 2 },
            coin_pile_inside_chest: { x: 947, y: 459, scale: 1.05, depth: 2 },
            coins_around_chest: { x: 957, y: 592, scale: 1, depth: 2 },
            end_screen_final_image: { x: 960, y: 540, scale: 1.25, depth: 1 },
            coin01: { x: 385, y: 235, scale: 1, depth: 1 },
            coin02: { x: 453, y: 232, scale: 1, depth: 1 },
            coin03: { x: 355, y: 221, scale: 1, depth: 1 },
            coin04: { x: 394, y: 272, scale: 1, depth: 1 },
            coin05: { x: 378, y: 316, scale: 1, depth: 1 },
            coin06: { x: 396, y: 200, scale: 1, depth: 1 },
            coin07: { x: 481, y: 173, scale: 1, depth: 1 },
            coin08: { x: 407, y: 176, scale: 1, depth: 1 },
            coin09: { x: 384, y: 143, scale: 1, depth: 1 },
            end_screen_rough_image: { x: 0, y: 0, scale: 1, depth: 1 },
            bg_godrays: { x: 960, y: 540, scale: 0.7, depth: 1 },
            glow: { x: 960, y: 540, scale: 0.7, depth: 1 },
            glow_lines: { x: 960, y: 540, scale: 1, depth: 1 },
        };
    }

    create() {
        this.transitionToEnd();
        this.winGame = this.sound.add('win_game_level_98');
        this.buttonClick = this.sound.add('button_click');
        this.winGame.play();

        this.createEndUI();
        this.storeIntractive();
        this.onOrientationChange();
        this.animateBox();

        this.bg_godrays.setAlpha(1);
        this.tweens.add({
            targets: this.bg_godrays,
            alpha: 0.5,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        this.tweens.add({
            targets: this.bg_godrays,
            rotation: 3.14,
            duration: 10000,
            repeat: -1,
            yoyo: true,
        });

        this.glow.setAlpha(1);
        this.tweens.add({
            targets: this.glow,
            alpha: 0,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.glow_lines.setAlpha(1);
        this.tweens.add({
            targets: this.glow_lines,
            alpha: 0,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.events.on('shutdown', this.shutdown, this);
    }

    getEditorKeys() {
        return [
            'logo',
            'play_button',
            'chest_bottom_base',
            'chest_frame01',
            'chest_frame02',
            'chest_frame03',
            'chest_frame04',
            'coin_pile_inside_chest',
            'coins_around_chest',
            'end_screen_final_image',
            'coin01',
            'coin02',
            'coin03',
            'coin04',
            'coin05',
            'coin06',
            'coin07',
            'coin08',
            'coin09',
            'bg_godrays',
            'glow',
            'glow_lines',
        ];
    }

    transitionToEnd() {
        this.cameras.main.fadeIn(250, 0, 0, 0);
    }

    animateBox() {
        this.time.delayedCall(250, () => {
            this.chest_frame01.setAlpha(1);
            this.time.delayedCall(100, () => {
                this.chest_frame01.setAlpha(0);
                this.chest_frame02.setAlpha(1);
                this.time.delayedCall(100, () => {
                    this.chest_frame02.setAlpha(0);
                    this.chest_frame03.setAlpha(1);
                    this.time.delayedCall(100, () => {
                        this.chest_frame03.setAlpha(0);
                        this.chest_frame04.setAlpha(1);
                        this._playPartyConfettiEffect();
                    });
                });
            });
        });
    }

    createEndUI() {
        this.logo = this.add.image(0, 0, 'logo').setOrigin(0.5).setAlpha(1);
        this.play_button = this.add.image(0, 0, 'play_button').setOrigin(0.5).setAlpha(1);
        this.chest_bottom_base = this.add.image(0, 0, 'chest_bottom_base').setOrigin(0.5).setAlpha(1);
        this.chest_frame01 = this.add.image(0, 0, 'chest_frame01').setOrigin(0.5).setAlpha(1);
        this.chest_frame02 = this.add.image(0, 0, 'chest_frame02').setOrigin(0.5).setAlpha(0);
        this.chest_frame03 = this.add.image(0, 0, 'chest_frame03').setOrigin(0.5).setAlpha(0);
        this.chest_frame04 = this.add.image(0, 0, 'chest_frame04').setOrigin(0.5).setAlpha(0);
        this.coin_pile_inside_chest = this.add.image(0, 0, 'coin_pile_inside_chest').setOrigin(0.5).setAlpha(1);
        this.coins_around_chest = this.add.image(0, 0, 'coins_around_chest').setOrigin(0.5).setAlpha(1);
        this.end_screen_final_image = this.add.image(0, 0, 'end_screen_final_image').setOrigin(0.5).setAlpha(1);

        this.bg_godrays = this.add.image(0, 0, 'bg_godrays').setOrigin(0.5).setAlpha(0).setBlendMode('ADD');
        this.glow = this.add.image(0, 0, 'glow_02').setOrigin(0.5).setAlpha(0).setBlendMode('ADD');
        this.glow_lines = this.add.image(0, 0, 'glow_lines_').setOrigin(0.5).setAlpha(0).setBlendMode('ADD');
    }

    // call this function to enable interactive for store
    storeIntractive() {

        // change play btn with original key
        this.play_button.setInteractive();
        this.play_button.on('pointerdown', () => this.cta());

        // change bg with original bg
        this.end_screen_final_image.setInteractive();
        this.end_screen_final_image.on('pointerdown', () => this.cta());

        this.restartPlayButtonPulse();
    }

    restartPlayButtonPulse() {
        if (!this.play_button) return;

        const baseScale = (this.currentEndLayout?.play_button?.scale || 0.6) * (this.currentEndLayoutScale || 1);

        this.tweens.killTweensOf(this.play_button);
        this.play_button.setScale(baseScale);
        this.tweens.add({
            targets: this.play_button,
            scale: baseScale * 1.05,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
    }

    cta() {
        let url = 'https://play.google.com/store/apps/details?id=com.brightpointstudios.apps.castle_royal';
        this.buttonClick.play();
        this.time.delayedCall(350, () => {
            window.open(
                url,
            );
        });
    }
    _initConfettiSystem() {
        if (this._confettiSystemReady) return;
        this._confettiSystemReady = true;

        this._confettiPieces = [];
        this._confettiUpdateBound = this._updateConfettiSystem.bind(this);
        this.events.on('update', this._confettiUpdateBound);

        this.events.once('shutdown', () => {
            this.events.off('update', this._confettiUpdateBound);
            this._confettiPieces?.forEach(p => p.sprite?.destroy());
            this._confettiPieces = [];
            this._confettiSystemReady = false;
        });
    }

    _updateConfettiSystem(time, delta) {
        if (!this._confettiPieces || this._confettiPieces.length === 0) return;

        const dt = Math.min(0.033, delta / 1000);
        const { width, height } = this.scale;

        for (let i = this._confettiPieces.length - 1; i >= 0; i--) {
            const c = this._confettiPieces[i];
            const s = c.sprite;

            if (!s || !s.active) {
                this._confettiPieces.splice(i, 1);
                continue;
            }

            c.vy += c.gravity * dt;
            c.vx *= (1 - c.drag * dt);
            c.vy *= (1 - c.drag * dt * 0.4);
            c.wobbleT += dt * c.wobbleSpeed;
            const wobble = Math.sin(c.wobbleT) * c.wobbleAmp;
            c.driftT += dt;
            const drift = Math.sin(c.driftT * c.driftFreq + c.driftPhase) * c.driftAmp;
            c.vx += (wobble + drift) * dt;

            s.x += c.vx * dt;
            s.y += c.vy * dt;
            s.rotation += c.av * dt;

            const flip = 0.65 + 0.35 * Math.sin(c.wobbleT * 2.4 + c.flipPhase);
            s.scaleY = c.baseScaleY * flip;

            c.life -= dt;
            if (c.life < 0.6) s.alpha = Math.max(0, c.life / 0.6);

            const off =
                s.y > height + 120 ||
                s.x < -180 ||
                s.x > width + 180 ||
                c.life <= 0;

            if (off) {
                s.destroy();
                this._confettiPieces.splice(i, 1);
            }
        }
    }

    _playPartyConfettiEffect() {
        // this.sound.play('confetti');
        this._initConfettiSystem();

        const { width, height } = this.scale;

        const particleKeys = [
            'confetti_particle_01',
            'confetti_particle_02',
            'confetti_particle_03',
            'confetti_particle_04',
            'confetti_particle_05',
            'confetti_particle_06',
            'confetti_particle_07',
        ];

        const cannons = [
            { originX: 0, delay: 100, dir: 1 },
            { originX: width, delay: 100, dir: -1 },
        ];

        const spawnBatch = (originX, dir, mult = 1) => {
            const QTY = 3;
            const count = Math.floor(((42 + Phaser.Math.Between(8, 14)) * QTY) * mult);

            const coneCenter = dir === 1 ? 10 : 200;
            const coneSpread = 100;

            for (let i = 0; i < count; i++) {
                const key = Phaser.Utils.Array.GetRandom(particleKeys);

                const Y_MIN = 1;
                const Y_MAX = 1;
                const spawnY = Phaser.Math.Between(height * Y_MIN, height * Y_MAX);

                const s = this.add.image(originX, spawnY, key);
                s.setDepth(9999);

                const scale = this.isLandscape ? Phaser.Math.FloatBetween(0.38, 1.5) : Phaser.Math.FloatBetween(0.38, 1.5) * 1.2;
                s.setScale(scale);
                s.setAlpha(1);

                s.rotation = Phaser.Math.FloatBetween(0, Math.PI * 2);

                const angleDeg = coneCenter + Phaser.Math.Between(-coneSpread, coneSpread);
                const angle = Phaser.Math.DegToRad(angleDeg);

                const speed = Phaser.Math.FloatBetween(width * 0.5, width * 1.1) * Phaser.Math.Linear(1, 0.75, Phaser.Math.Clamp(scale, 0.15, 1.05));

                const vx = Math.cos(angle) * speed + Phaser.Math.FloatBetween(-80, 80);
                const vy = Math.sin(angle) * speed - Phaser.Math.FloatBetween(height * 0.55, height * 0.95);

                const gravity = Phaser.Math.FloatBetween(1200, 1900) * Phaser.Math.Linear(0.85, 1.25, Phaser.Math.Clamp(scale, 0.55, 1.15));
                const drag = Phaser.Math.FloatBetween(0.6, 1.15);

                const wobbleSpeed = Phaser.Math.FloatBetween(7, 13);
                const wobbleAmp = Phaser.Math.FloatBetween(220, 520) * Phaser.Math.Linear(1.0, 0.6, Phaser.Math.Clamp(scale, 0.25, 1.15));

                const driftAmp = Phaser.Math.FloatBetween(120, 260);
                const driftFreq = Phaser.Math.FloatBetween(1.3, 2.4);
                const driftPhase = Phaser.Math.FloatBetween(0, Math.PI * 2);

                const av = Phaser.Math.FloatBetween(-14, 14) * Phaser.Math.Linear(1.35, 0.75, Phaser.Math.Clamp(scale, 0.25, 1.15));

                const life = Phaser.Math.FloatBetween(2.2, 3.4) * Phaser.Math.Linear(1.15, 0.9, Phaser.Math.Clamp(scale, 0.25, 1.15));

                const baseScaleY = scale;

                this._confettiPieces.push({
                    sprite: s,
                    vx,
                    vy,
                    gravity,
                    drag,
                    wobbleT: Phaser.Math.FloatBetween(0, 10),
                    wobbleSpeed,
                    wobbleAmp,
                    driftT: 0,
                    driftAmp,
                    driftFreq,
                    driftPhase,
                    av,
                    life,
                    baseScaleY,
                    flipPhase: Phaser.Math.FloatBetween(0, Math.PI * 2),
                });
            }
        };

        cannons.forEach(({ originX, delay, dir }) => {
            this.time.delayedCall(delay, () => {
                spawnBatch(originX, dir, 1.0);
                this.time.delayedCall(100, () => spawnBatch(originX, dir, 0.7));
            });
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
        if (this.sound) {
            this.sound.stopAll();
        }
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
        const width = window.innerWidth || gameSize.width || this.scale.width;
        const height = window.innerHeight || gameSize.height || this.scale.height;
        const isLandscape = width > height;
        const layout = isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;
        const baseSize = isLandscape ? this.BASE_LANDSCAPE : this.BASE_PORTRAIT;
        const layoutScale = Math.min(width / baseSize.width, height / baseSize.height);
        const offsetX = (width - baseSize.width * layoutScale) / 2;
        const offsetY = (height - baseSize.height * layoutScale) / 2;

        this.isLandscape = isLandscape;
        this.currentEndLayout = layout;
        this.currentEndLayoutScale = layoutScale;

        const setResponsiveItem = (target, item) => {
            const x = offsetX + item.x * layoutScale;
            const y = offsetY + item.y * layoutScale;
            const scale = item.scale !== undefined ? item.scale * layoutScale : undefined;

            target.setPosition(x, y);
            if (scale !== undefined) target.setScale(scale);
            if (item.alpha !== undefined) target.setAlpha(item.alpha);
            if (item.depth) target.setDepth(item.depth);
            if (item.angle !== undefined) target.setAngle(item.angle);
            if (item.r !== undefined) target.setRotation(item.r);
        };

        const setCoverBackground = (target, item) => {
            if (!target || !target.texture) return;

            const source = target.texture.getSourceImage();
            const coverScale = Math.max(width / source.width, height / source.height);

            target.setPosition(width / 2, height / 2).setScale(coverScale);
            if (item.depth) target.setDepth(item.depth);
            if (item.alpha !== undefined) target.setAlpha(item.alpha);
        };

        for (const key in layout) {
            if (this[key] && layout.hasOwnProperty(key)) {
                if (key === 'end_screen_final_image') {
                    setCoverBackground(this[key], layout[key]);
                }
                else {
                    setResponsiveItem(this[key], layout[key]);
                }
            }
        }
        this.restartPlayButtonPulse();
    }
}
