const allCards = [
    'clubs_10',
    'clubs_j',
    'clubs_4',
    'clubs_5',
    'clubs_8',
    'clubs_9',
    'clubs_q',
    'diamonds_10',
    'diamonds_2',
    'diamonds_5',
    'diamonds_7',
    'diamonds_9',
    'diamonds_j',
    'diamonds_q',
    'heart_10',
    'heart_3',
    'heart_4',
    'heart_8',
    'heart_9',
    'heart_j',
    'heart_k',
    'spades_10',
    'spades_6',
    'spades_7',
    'spades_j2',
    'spades_a',
    'spades_j',
    'spades_2',
];
class Game extends Phaser.Scene {
    constructor() {
        super('Game');

        this.stacks = [];
        this.isGameEnding = false;

        this.BASE_PORTRAIT = { width: 1080, height: 1920 };
        this.BASE_LANDSCAPE = { width: 1920, height: 1080 };

        this.LAYOUT_PORTRAIT = {
            laneWidth: 879,
            startX: 90,

            talonContainer: { x: 0, y: 0, depth: 10 },
            spades_a: { x: 540, y: 1280, scale: 0.22, depth: 6 },

            cardContainer: { x: 0, y: 0, depth: 10 },

            bg_bottom: { x: 542, y: 1572, scale: 1.17, depth: 2 },
            bg_full: { x: 0, y: 0, scale: 1, depth: 1 },
            bg_top_copy: { x: 544, y: 550, scale: 1.14 },
            blue_car: { x: 90, y: 1136, scale: 1.1, depth: 5 },
            finish_line: { x: 969, y: 957, scale: 1, depth: 3 },
            green_car: { x: 90, y: 874, scale: 1.1, depth: 5 },
            red_car: { x: 90, y: 1010, scale: 1.1, depth: 5 },
            road_lanes_1: { x: 54, y: 960, scale: 1, depth: 2 },
            road_lanes_2: { x: 1030, y: 960, scale: 1, depth: 2 },
            talon: { x: 540, y: 1310, scale: 1.1, depth: 5 },
            top_right_extras: { x: 1057, y: 609, scale: 0.8, depth: 3 },
            top_left_extras: { x: 5, y: 597, scale: 0.8, depth: 3 },
            bottom_left_extras: { x: 30, y: 1290, scale: 0.8, depth: 3 },
            bottom_right_extras: { x: 1038, y: 1293, scale: 0.8, depth: 3 },
            final_chest: { x: 525, y: 400, scale: 0.8, depth: 4 },
            gold_podium: { x: 540, y: 430, scale: 0.8, depth: 1 },
            level_flow: { x: 0, y: 0, scale: 1, depth: 1 },
            count: { x: 540, y: 660, scale: 1, depth: 10 },
            logo: { x: 180, y: 120, scale: 0.6, depth: 10, alpha: 1 },

            play_button: { x: 540, y: 1700, scale: 0.6, depth: 20 },
            logo2: { x: 540, y: 180, scale: 1, depth: 20 },
            oh_no_: { x: 540, y: 770, depth: 20, scale: 0.9 },
            your__racer__lost__: { x: 540, y: 950, scale: 0.9, depth: 20 },
            out_of_moves_: { x: 540, y: 770, scale: 0.9, depth: 20 },
            try_again_: { x: 540, y: 950, scale: 0.9, depth: 20 },

            hurray: { x: 540, y: 770, scale: 0.9, depth: 20 },
            you_won_: { x: 540, y: 950, scale: 0.9, depth: 20 },
        };

        this.LAYOUT_LANDSCAPE = {
            laneWidth: 1140,
            startX: 400,

            talonContainer: { x: 0, y: 0, depth: 10 },
            spades_a: { x: 960, y: 870, scale: 0.22 },

            cardContainer: { x: 0, y: 0, depth: 10 },

            bg_bottom: { x: 960, y: 1390, scale: 2.02, depth: 2 },
            bg_full: { x: 0, y: 0, scale: 1, depth: 1 },
            bg_top_copy: { x: 960, y: 250, scale: 2 },
            blue_car: { x: 400, y: 730, scale: 1.1, depth: 5 },
            finish_line: { x: 1540, y: 550, scale: 1, depth: 3 },
            green_car: { x: 400, y: 466, scale: 1.1, depth: 5 },
            red_car: { x: 400, y: 600, scale: 1.1, depth: 5 },
            road_lanes_1: { x: 460, y: 550, scale: 1, depth: 2 },
            road_lanes_2: { x: 1440, y: 550, scale: 1, depth: 2 },
            talon: { x: 960, y: 910, scale: 1.1, depth: 5 },
            top_right_extras: { x: 1680, y: 150, scale: 1.1, depth: 3 },
            top_left_extras: { x: 190, y: 150, scale: 1.1, depth: 3 },
            bottom_left_extras: { x: 260, y: 900, scale: 1.1, depth: 3 },
            bottom_right_extras: { x: 1610, y: 910, scale: 1.1, depth: 3 },
            final_chest: { x: 960, y: 90, scale: 1, depth: 4 },
            gold_podium: { x: 960, y: 130, scale: 1, depth: 1 },
            level_flow: { x: 0, y: 0, scale: 1, depth: 1 },
            count: { x: 960, y: 250, scale: 1, depth: 10 },

            logo: { x: 180, y: 120, scale: 0.6, depth: 10, alpha: 1 },

            play_button: { x: 960, y: 800, scale: 0.6, depth: 20 },
            logo2: { x: 960, y: 150, scale: 0.75, depth: 20 },
            oh_no_: { x: 960, y: 370, depth: 20 },
            your__racer__lost__: { x: 960, y: 550, depth: 20 },
            out_of_moves_: { x: 960, y: 370, scale: 0.9, depth: 20 },
            try_again_: { x: 960, y: 550, scale: 0.9, depth: 20 },

            hurray: { x: 960, y: 370, scale: 0.9, depth: 20 },
            you_won_: { x: 960, y: 550, scale: 0.9, depth: 20 },
        };
    }

    init(data) {
        const finalData = data.selectCar || "GREEN";
        let cars = { BLUE: 'blue_car', RED: 'red_car', GREEN: 'green_car' }
        this.selectCar = cars[finalData];
        this.allRowsCards = cardRows[finalData] || cardRows.GREEN;
        this.LAYOUT_LANDSCAPE = { ...this.LAYOUT_LANDSCAPE, ...carPos_LANDSCAPE[finalData] };
        this.LAYOUT_PORTRAIT = { ...this.LAYOUT_PORTRAIT, ...carPos_PORTRAIT[finalData] };
    }

    preload() {
        Start.prototype.loadAllTheAssets.call(this);
    }

    create() {
        this.bgm = this.sound.add('bgm_v02_loop');
        this.carSound = this.sound.add('car_engine_loop');
        this.bgm.play({ loop: true, volume: 0.2 });
        this.carSound.play({ loop: true });

        this.transitionToStart();
        this.createGameUI();
        this.onOrientationChange();
        this.startingGame();
    }

    playIdle(car) {
        if (!car) return;
        this.tweens.killTweensOf(car);
        if (this.selectCar === car.texture.key) {
            const layoutScale = this.currentGameLayoutState?.layoutScale || 1;
            this.you_pin.setPosition(car.x - 10 * layoutScale, car.y - 100 * layoutScale);
        }

        car.idleTween = this.tweens.add({
            targets: car,
            // y: '+=0.9',
            scaleY: '+=0.02',
            duration: 100 + Math.random() * 50,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
        });
    }
    moveCar(car, targetX, duration) {
        if (car.idleTween) car.idleTween.stop();
        this.tweens.killTweensOf(car);

        // 2. Moving Animation
        return new Promise((resolve) => {
            this.tweens.add({
                targets: car,
                x: targetX,
                angle: 2,
                duration,
                ease: 'Power2.easeIn',
                onUpdate: () => {
                    if (this.selectCar === car.texture.key) {
                        const layoutScale = this.currentGameLayoutState?.layoutScale || 1;
                        this.you_pin.setPosition(car.x - 10 * layoutScale, car.y - 100 * layoutScale);
                    }
                },
                onComplete: () => {
                    this.tweens.add({
                        targets: car,
                        angle: 0,
                        duration: 200,
                        onComplete: () => {
                            if (car.x >= this.finish_line.x && !this._luckyConfettiTriggered) {
                                this.isGameEnding = true;
                                this.disableAllPlayableCards();
                                if (this.idleTimer) {
                                    this.idleTimer.remove();
                                    this.idleTimer.destroy();
                                    this.idleTimer = null;
                                }
                                const allCars = [this.blue_car, this.red_car, this.green_car];
                                const winner = car;
                                const losers = allCars.filter(c => c !== winner);

                                losers.forEach(loser => {
                                    this.playSmokeEffect(loser);
                                });
                                if (this.selectCar === car.texture.key) {
                                    this._luckyConfettiTriggered = true;
                                    this.gameWin = true;
                                    // console.log("game win")
                                    this.sound.play('game_success_win');
                                    this.overlay.setVisible(true).setAlpha(0).setInteractive();
                                    this.tweens.add({
                                        targets: this.overlay,
                                        alpha: 0.7,
                                        duration: 300,
                                        onComplete: () => {
                                            this.hurray.setVisible(true);
                                            this.you_won_.setVisible(true);
                                            this.tweens.add({
                                                targets: [this.hurray, this.you_won_],
                                                alpha: { from: 0.2, to: 1 },
                                                duration: 400,
                                            })
                                        }
                                    });
                                    this.time.delayedCall(600, () => {
                                        this._playPartyConfettiEffect();
                                    });
                                    this.time.delayedCall(1800, () => {
                                        this.transitionToEnd();
                                        resolve();
                                    });
                                }
                                else {
                                    this._luckyConfettiTriggered = false;
                                    // console.log("other car win", car.texture.key)
                                    this.time.delayedCall(1000, () => {
                                        this.gameLostScreen('lost');
                                    })
                                    resolve();
                                }
                            }
                            resolve();
                            this.playIdle(car)
                        }
                    });
                }
            });
        });
    }

    playSmokeEffect(car) {
        const smoke = this.add.sprite(car.x - 120, car.y - 20, 'smoke_puff_01')
            .setOrigin(0.5, 0.5)
            .setDepth(car.depth - 1)
            .setScale(0.2)
            .setAlpha(0.7);

        this.tweens.add({
            targets: smoke,
            scale: { from: 0.2, to: 1.2 },
            alpha: { from: 0.7, to: 0 },
            angle: '+=60',
            duration: 1500,
            ease: 'Cubic.easeOut',
            onComplete: () => {
                smoke.destroy();
            }
        });
    }

    animateCardsEntrance() {
        const layout = this.isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;
        const { height } = this.scale;

        this.updateCardContainerLayout();
        const cardFinalY = this.cardContainer.y;
        this.cardContainer.y = -height - this.cardContainer.getBounds().height;
        this.isCardContainerEntering = true;

        this.updateTalonContainerLayout();
        const talonFinalY = this.talonContainer.y;
        this.talonContainer.y = this.currentGameLayoutState.height + this.talonContainer.getBounds().height
        this.isTalonEntering = true;

        return new Promise((resolve) => {

            this.tweens.add({
                targets: this.cardContainer,
                y: cardFinalY,
                alpha: 1,
                duration: 400,
                onComplete: () => {
                    this.isCardContainerEntering = false;
                    this.updateCardContainerLayout();
                    this.updateCardBacksOverCards();
                }
            });
            this.tweens.add({
                targets: this.talonContainer,
                y: talonFinalY,
                alpha: 1,
                duration: 500,
                onComplete: () => {
                    this.isTalonEntering = false;
                    this.updateTalonContainerLayout();
                    resolve();
                }
            });
        });
    }

    startingGame() {
        this.gameWin = false;
        [this.blue_car, this.red_car, this.green_car].forEach(car => car.currentCol = 0);

        this._luckyConfettiTriggered = false;
        this.count.setVisible(false);

        this.initiateGameCard();
    }

    runCounter() {
        this.sound.play('race_countdown_01')
        const runCountdown = (txt, nextDelay, callback) => {
            if (this.isGameStarted || !this.count) return;
            this.count.setTexture(txt)
            const layoutScale = this.currentGameLayoutState?.layoutScale || 1;
            this.tweens.add({
                targets: this.count,
                scale: { from: 0.8 * layoutScale, to: 1 * layoutScale },
                alpha: { from: 0.9, to: 1 },
                duration: 300,
                // yoyo: true,
                // repeat: 0,
                ease: 'Sine.easeInOut',
                onComplete: () => {
                    this.time.delayedCall(nextDelay, () => {
                        if (!this.isGameStarted) callback();
                        this.count.setScale(0);
                    });
                }
            });
        };

        this.count.setVisible(true);
        runCountdown('three', 100, () => {
            runCountdown('two', 100, () => {
                runCountdown('one', 100, () => {
                    this.isGameStarted = true;
                    this.count.setVisible(false);
                    this.sound.play('applause_cheering', { volume: 0.5 });
                    this.runStartFlipsThenEnableFirst();
                });
            });
        });
    }


    getCardValue(key) {
        let part = key.split('_')[1]; // gets '10', 'a', 'q', etc.
        if (part === 'a') return 1;
        if (part === 'j') return 11;
        if (part === 'j2') return 11;
        if (part === 'q') return 12;
        if (part === 'k') return 13;
        return parseInt(part);
    }

    async initiateGameCard() {
        this.lastHint = null;
        this.createBackOverlays();
        this.stackProgress = new Array(9).fill(0);

        await this.animateCardsEntrance();

        this.createHandPointer();
        // Game state for playable cards
        this.playableCards = [];
        this.isGameStarted = false;
        this.stackState = [];
        this.playedCards = new Set();

        this.talon.card = this.spades_a;

        this.allRowsCards.forEach((stack, j) => {
            this.stackState[j] = [...stack]; // save full stack

            // Just push top card (index 2) directly — no loop needed
            this.playableCards.push(stack[2]);
        });

        this.time.delayedCall(150, () => {
            this.runCounter();
        });
        // this.runStartFlipsThenEnableFirst();
    }

    async runStartFlipsThenEnableFirst() {
        if (!this.isGameStarted) return;
        this.disableAllPlayableCards();

        await this.flipMany(this.playableCards);
        await this.flipCard('spades_a', { delay: 250 });

        this.startIdleTimer();
        this.enablePlayableCard();
    }

    enablePlayableCard() {
        // this.disableAllPlayableCards();
        let isEnd = this.hasValidCards();
        if (!isEnd.length) {
            // console.log('No valid moves - Game Lost!');
            this.time.delayedCall(1000, () => {
                this.gameLostScreen('deadlock');
            });
            return
        };

        for (let j = 0; j < this.playableCards.length; j++) {
            const cardKey = this.playableCards[j];
            const card = this[cardKey];
            if (card && !card.back) {
                card.setInteractive();
                card.on('pointerdown', () => {
                    this.handPointer.setVisible(false);
                    this.resetIdleTimer();
                    this.checkCardPlay(cardKey);
                });
            }
        }
    }

    disableAllPlayableCards() {
        allCards.forEach(k => {
            if (this[k]) {
                this[k].disableInteractive();
                this[k].off("pointerdown");
            }
        });
    }

    checkCardPlay(cardKey) {
        const value = this.getCardValue(cardKey);
        const talonValue = this.talon.card.getData('value');

        if (Math.abs(value - talonValue) == 1 || Math.abs(value - talonValue) == 12) {
            // console.log("RIGHT! ", cardKey);
            this.rightCardPlay(cardKey);
        } else {
            // console.log("WRONG! ", cardKey);
            this.invalidCardShake(cardKey)
        }
    }

    invalidCardShake(cardKey, { duration = 320, distance = 7 } = {}) {
        this.sound.play('invalid_card');
        const card = this[cardKey];
        const back = this.cardBacksMap?.[cardKey];
        if (!card || !back) return Promise.resolve();

        const target = (back.visible !== false) ? back : card;

        if (target.getData("isShaking")) return Promise.resolve();
        target.setData("isShaking", true);

        const ox = target.x;

        return new Promise((resolve) => {
            this.tweens.add({
                targets: target,
                x: ox + distance,
                duration: duration / 6,
                ease: "Linear",
                yoyo: true,
                repeat: 2,
                onComplete: () => {
                    target.x = ox;
                    target.setData("isShaking", false);
                    resolve();
                }
            });
        });
    }

    rightCardPlay(cardKey) {
        this.sound.play('valid_card');
        // Remove from playable
        const index = this.playableCards.indexOf(cardKey);
        if (index > -1) {
            this.playableCards.splice(index, 1);
        }
        this.playedCards.add(cardKey);
        let card = this[cardKey]
        card.disableInteractive();
        const cardWorld = card.getWorldTransformMatrix();
        this.cardContainer.remove(card)
        card.setPosition(cardWorld.tx, cardWorld.ty);
        card.setScale(card.scaleX * (this.currentGameLayoutState?.layoutScale || 1));
        card.setDepth(20)

        this.animateCardPlay({ cardKey, destinationCardKey: 'spades_a' });

        this.revealNextInStack(cardKey);
    }

    async revealNextInStack(removeKey) {
        // Find stack containing this key (anywhere in stack, not just top)
        const stackIndex = this.stackState.findIndex(s => s.includes(removeKey));
        if (stackIndex === -1) return;

        const stack = this.stackState[stackIndex];

        // Remove the card from wherever it is in the stack
        const cardPos = stack.indexOf(removeKey);

        // stackProgress update karo splice se pehle
        if (cardPos === 2 || cardPos === 0) {
            this.stackProgress[stackIndex] += 0.33;
        }

        stack.splice(cardPos, 1);


        if (stack.length === 0) {
            this.stackProgress[stackIndex] = 1; // fully clear
            await this.carMoveingStart(stackIndex);
            let isEnd = this.hasValidCards();
            if (!isEnd.length && !this.gameWin && !this.isGameEnding) {
                this.disableAllPlayableCards();
                // console.log('No valid moves - Game Lost!');
                this.time.delayedCall(1000, () => {
                    this.gameLostScreen('deadlock');
                });
            };
            return;
        } else {
            await this.carMoveingStart(stackIndex);
        }
        this.disableAllPlayableCards();

        stack.forEach(cardKey => {
            if (!this.playableCards.includes(cardKey)) {
                this.playableCards.push(cardKey);
            }
        });
        if (stack.length > 1) {
            await this.flipMany(stack, { delay: 250 });
        }
        this.enablePlayableCard();
    }

    hasValidCards() {
        const currentTalonValue = this.talon.card.getData('value');
        const validMoves = this.playableCards.filter(cardKey => {
            const diff = Math.abs(this.getCardValue(cardKey) - currentTalonValue);
            return diff === 1 || diff === 12;
        });
        return validMoves
    }

    getPathProgress(rowIndex) {
        const rowStart = rowIndex * 3;
        let totalProgress = 0;

        for (let col = 0; col < 3; col++) {
            const stackIndex = rowStart + col;
            if (stackIndex >= this.stackState.length) break;

            const progress = this.stackProgress[stackIndex];

            if (progress === 1) {
                totalProgress += 1; // fully empty
            } else if (progress > 0) {
                totalProgress += progress; // partial
                break;
            } else {
                break; // blocked
            }
        }

        return totalProgress;
    }
    carMoveingStart(index) {
        const rowIndex = Math.floor(index / 3);
        const cars = [this.green_car, this.red_car, this.blue_car];
        const car = cars[rowIndex];

        if (!car) return Promise.resolve();

        const pathProgress = this.getPathProgress(rowIndex);

        if (car.currentCol >= pathProgress) return Promise.resolve();

        const state = this.currentGameLayoutState || this.getResponsiveLayoutState();
        const isLandscape = state.isLandscape;
        const carkey = car.texture.key;
        const layout = isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;

        this.sound.play('car_engine_revving', { seek: 0.4, duration: 0.8 });

        car.currentCol = pathProgress;

        const positionMap = [
            { max: 0.34, l: 0.07, p: 0.10 },
            { max: 0.67, l: 0.18, p: 0.20 },
            { max: 1.00, l: 0.28, p: 0.27 },
            { max: 1.34, l: 0.35, p: 0.32 },
            { max: 1.67, l: 0.43, p: 0.41 },
            { max: 2.00, l: 0.52, p: 0.49 },
            { max: 2.34, l: 0.58, p: 0.55 },
            { max: 2.67, l: 0.68, p: 0.65 },
            { max: 3.00, finish: true },
        ];

        const pos = positionMap.find(p => pathProgress <= p.max);
        if (!pos) return Promise.resolve();

        if (pos.finish) {
            if (this.selectCar === car.texture.key) this.sound.play('applause_cheering');
            car.currentCol = 3;
            const tx = isLandscape
                ? this.LAYOUT_LANDSCAPE.finish_line.x + 480
                : this.LAYOUT_PORTRAIT.finish_line.x + 200;
            this.LAYOUT_LANDSCAPE[carkey].x = tx;
            this.LAYOUT_PORTRAIT[carkey].x = tx;
            return this.moveCar(car, this.toScreenX(tx, state), 900);
        }

        const txL = this.LAYOUT_LANDSCAPE.startX + (this.LAYOUT_LANDSCAPE.laneWidth * pos.l);
        const txP = this.LAYOUT_PORTRAIT.startX + (this.LAYOUT_PORTRAIT.laneWidth * pos.p);

        this.LAYOUT_LANDSCAPE[carkey].x = txL;
        this.LAYOUT_PORTRAIT[carkey].x = txP;

        const tx = isLandscape ? txL : txP;
        return this.moveCar(car, this.toScreenX(tx, state), 400);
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
        this.handPointer.setOrigin(0, 0).setDepth(9999).setVisible(false).setScale(0.5);
        this.cardContainer.add(this.handPointer)
        this.isHintPlaying = false;
        this.currentHintTarget = null;
        this.handPointerLayoutTimer = null;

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

        this.handPointerLayoutTimer = this.time.delayedCall(900, () => {
            this.handPointer.setVisible(false);
            this.isHintPlaying = false;
            this.handPointerLayoutTimer = null;
            if (this.isGameStarted) {
                this.resetIdleTimer();
            }
        });
    }

    getClampedHandPointerPosition(x, y) {
        if (!this.handPointer || !this.cardContainer) return { x, y };

        const state = this.currentGameLayoutState || this.getResponsiveLayoutState();
        const padding = 8;
        const containerScale = this.cardContainer.scaleX || state.layoutScale || 1;
        const maxX = Math.max(
            padding,
            (state.width - this.cardContainer.x - this.handPointer.displayWidth * containerScale - padding) / containerScale
        );
        const maxY = Math.max(
            padding,
            (state.height - this.cardContainer.y - this.handPointer.displayHeight * containerScale - padding) / containerScale
        );
        const minX = (padding - this.cardContainer.x) / containerScale;
        const minY = (padding - this.cardContainer.y) / containerScale;

        return {
            x: Phaser.Math.Clamp(x, minX, maxX),
            y: Phaser.Math.Clamp(y, minY, maxY),
        };
    }

    getHandPointerEndPosition(pointing) {
        const isLandscape = this.currentGameLayoutState?.isLandscape ?? (this.scale.width > this.scale.height);
        const dw = -10;
        const dh = isLandscape ? -40 : -50;

        return this.getClampedHandPointerPosition(pointing.x + dw, pointing.y + dh);
    }

    triggerHandAnimation() {
        if (this.isHintPlaying || !this.isGameStarted) return;

        let validMoves = this.hasValidCards()

        if (validMoves.length == 0 || !this.isGameStarted) return;

        const layoutScale = this.currentGameLayoutState?.layoutScale || 1;
        const isLandscape = this.currentGameLayoutState?.isLandscape ?? (this.scale.width > this.scale.height);
        let newValue;
        this.isHintPlaying = true;

        if (validMoves.length > 1) {
            do {
                newValue = Phaser.Utils.Array.GetRandom(validMoves);
            } while (newValue === this.lastHint);
        }
        else {
            newValue = validMoves[0];
        }

        this.lastHint = newValue;
        this.currentHintTarget = newValue;
        const pointing = this[newValue];

        if (!pointing) {
            this.isHintPlaying = false;
            return;
        }

        const sw = 100;
        const sh = 150;
        const startPosition = this.getClampedHandPointerPosition(pointing.x + sw, pointing.y + sh);
        this.handPointer.setPosition(startPosition.x, startPosition.y);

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
                    this.time.delayedCall(900, () => {
                        this.handPointer.setVisible(false);
                        this.isHintPlaying = false;
                        this.currentHintTarget = null;
                    this.resetIdleTimer();
                });
            }
        });
    }

    createGameUI() {
        this.bg_bottom = this.add.image(0, 0, 'bg_bottom').setOrigin(0.5).setAlpha(1);
        this.bg_top_copy = this.add.image(0, 0, 'bg_top_copy').setOrigin(0.5).setAlpha(1);
        this.blue_car = this.add.image(0, 0, 'blue_car').setOrigin(0.5, 1).setAlpha(1);
        this.finish_line = this.add.image(0, 0, 'finish_line').setOrigin(0.5).setAlpha(1);
        this.green_car = this.add.image(0, 0, 'green_car').setOrigin(0.5, 1).setAlpha(1);
        this.red_car = this.add.image(0, 0, 'red_car').setOrigin(0.5, 1).setAlpha(1);
        this.road_lanes_1 = this.add.image(0, 0, 'road_lanes').setOrigin(0.5).setAlpha(1);
        this.road_lanes_2 = this.add.image(0, 0, 'road_lanes').setOrigin(0.5).setAlpha(1);
        this.talon = this.add.image(0, 0, 'talon').setOrigin(0.5).setAlpha(1);
        this.top_right_extras = this.add.image(0, 0, 'top_right_extras').setOrigin(0.5).setAlpha(1);
        this.top_left_extras = this.add.image(0, 0, 'top_left_extras').setOrigin(0.5).setAlpha(1);
        this.bottom_left_extras = this.add.image(0, 0, 'bottom_left_extras').setOrigin(0.5).setAlpha(1);
        this.bottom_right_extras = this.add.image(0, 0, 'bottom_right_extras').setOrigin(0.5).setAlpha(1);
        this.final_chest = this.add.image(0, 0, 'final_chest').setOrigin(0.5).setAlpha(1);
        this.gold_podium = this.add.image(0, 0, 'gold_podium').setOrigin(0.5).setAlpha(1);

        this.count = this.add.image(0, 0, 'three').setOrigin(0.5).setAlpha(1);

        this.logo = this.add.image(0, 0, 'logo').setOrigin(0.5).setAlpha(1);
        this.you_pin = this.add.image(0, 0, 'you_pin').setOrigin(0.5).setAlpha(1).setDepth(5);

        this.overlay = this.add.rectangle(0, 0, 1, 1, 0x000000).setOrigin(0).setDepth(20).setVisible(false);
        this.play_button = this.add.image(0, 0, 'play_button').setOrigin(0.5).setAlpha(1).setVisible(false);
        this.logo2 = this.add.image(0, 0, 'logo').setOrigin(0.5).setAlpha(1).setVisible(false);
        this.oh_no_ = this.add.image(0, 0, 'oh_no_').setOrigin(0.5).setVisible(false);
        this.your__racer__lost__ = this.add.image(0, 0, 'your__racer__lost__').setOrigin(0.5).setVisible(false);
        this.out_of_moves_ = this.add.image(0, 0, 'out_of_moves_').setOrigin(0.5).setVisible(false);
        this.try_again_ = this.add.image(0, 0, 'try_again_').setOrigin(0.5).setVisible(false);


        this.createCardUI();

        this.hurray = this.add.image(0, 0, 'hurray').setOrigin(0.5).setVisible(false);
        this.you_won_ = this.add.image(0, 0, 'you_won_').setOrigin(0.5).setVisible(false);
    }

    createCardUI() {
        this.cardContainer = this.add.container(0, 0).setDepth(50);

        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 3; j++) {
                let key = this.allRowsCards[i][j];
                let cardValue = this.getCardValue(key);
                this[key] = this.add.image(0, 0, key).setOrigin(0.5).setData('value', cardValue);
                this.cardContainer.add(this[key]);
            }
        }
        this.spades_a = this.add.image(0, 0, 'spades_a').setOrigin(0.5).setData('value', this.getCardValue('spades_a'));
        this.talonContainer = this.add.container(0, 0);
        this.talonContainer.add([this.talon, this.spades_a]);
    }

    createBackOverlays() {
        if (this.cardBacksMap) {
            Object.values(this.cardBacksMap).forEach(b => b && b.destroy());
        }
        this.cardBacksMap = {};

        allCards.forEach((key) => {
            const card = this[key];
            if (!card) return;

            const back = this.add.image(card.x, card.y, "back_card_").setOrigin(0.5);

            back.setScale(card.scaleX, card.scaleY);
            back.setRotation(card.rotation);
            back.setAlpha(card.alpha);

            card.back = back

            const idx = this.cardContainer.getIndex(card);
            if (idx > -1) {
                this.cardContainer.addAt(back, idx + 1);
            }
            else {
                const idx = this.talonContainer.getIndex(card);
                this.talonContainer.addAt(back, idx + 1);
            }
            this.cardBacksMap[key] = back;
        });
    }

    updateCardBacksOverCards() {
        if (!this.cardBacksMap) return;

        Object.keys(this.cardBacksMap).forEach((key) => {
            const card = this[key];
            const back = this.cardBacksMap[key];
            if (!card || !back) return;

            back.setPosition(card.x, card.y);
            back.setScale(card.scaleX, card.scaleY);
            back.setRotation(card.rotation);
            back.setAlpha(card.alpha);
        });
    }


    // card flipping animation
    flipCard(cardKey, {
        duration = 200,
        delay = 0,
        callback = null
    } = {}) {

        const card = this[cardKey];

        let overlay = this.cardBacksMap?.[cardKey];

        if (!card || !overlay) {
            return;
        }

        const originalScaleX = card.scaleX;

        return new Promise((resolve) => {

            this.tweens.add({
                targets: [card, overlay],
                scaleX: 0,
                duration: duration,
                delay: delay,
                ease: "Linear",

                onComplete: () => {

                    overlay.setVisible(false);
                    card.scaleX = 0;

                    this.tweens.add({
                        targets: card,
                        scaleX: originalScaleX,
                        duration: duration,
                        ease: "Linear",

                        onComplete: () => {
                            card.back = null;
                            if (callback) callback();
                            if (resolve) resolve();
                        }
                    });

                }
            });

        });
    }

    // flip many cards by array
    flipMany(keys, options = {}) {
        return Promise.all(keys.map(k => this.flipCard(k, { ...options })));
    }

    // card animation path after click
    animateCardPlay({
        cardKey,
        destinationCardKey,
        curveHeight = 250,
        duration = 600,
        rotate = true
    }) {
        const card = this[cardKey];
        const destination = this[destinationCardKey];

        if (!card || !destination) return;
        this.talon.card = card;

        const isLeftSide = card.x < this.scale.width / 2;
        let rotation = isLeftSide ? 360 : -360;

        const startX = card.x;
        const startY = card.y;

        const destinationWorld = destination.getWorldTransformMatrix();
        const endX = destinationWorld.tx;
        const endY = destinationWorld.ty;
        const responsiveCurveHeight = curveHeight * (this.currentGameLayoutState?.layoutScale || 1);

        const path = new Phaser.Curves.CubicBezier(
            new Phaser.Math.Vector2(startX, startY),
            new Phaser.Math.Vector2(startX + (endX - startX) * 0.25, startY - responsiveCurveHeight),
            new Phaser.Math.Vector2(startX + (endX - startX) * 0.75, startY - responsiveCurveHeight),
            new Phaser.Math.Vector2(endX, endY)
        );

        const follower = { t: 0 };

        return new Promise((resolve) => {
            this.tweens.add({
                targets: follower,
                t: 1,
                duration: duration,
                ease: "Linear",

                onUpdate: (_, t) => {
                    const point = path.getPoint(follower.t);
                    card.setPosition(point.x, point.y);

                    if (rotate) {
                        card.angle = rotation * follower.t;
                    }
                },

                onComplete: () => {
                    const localPoint = this.talonContainer.getWorldTransformMatrix().applyInverse(endX, endY);
                    const cardLayout = this.currentGameLayoutState?.layout?.spades_a;
                    card.setPosition(localPoint.x, localPoint.y);
                    if (cardLayout?.scale) card.setScale(cardLayout.scale);
                    card.angle = 0;
                    this.talonContainer.add(card)
                    resolve();
                }
            });
        });
    }

    transitionToStart() {
        this.cameras.main.fadeIn(250, 0, 0, 0);
    }

    transitionToEnd() {
        this.cameras.main.fadeOut(500, 0, 0, 0, (camera, progress) => {
            if (progress === 1) {
                this.scene.start('End')
            }
        });
    }


    // confetti blast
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
        this.sound.play('confetti');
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

    gameLostScreen(type) {
        this.overlay.setVisible(true).setAlpha(0).setInteractive();
        this.tweens.killAll();
        this.sound.play('game_fail');
        this.tweens.add({
            targets: this.overlay,
            alpha: 0.8,
            duration: 800,
            hold: 200,
            onComplete: () => {
                this.play_button.setVisible(true).setInteractive();
                this.play_button.on('pointerdown', () => this.cta());
                this.logo2.setVisible(true);

                if (type === 'lost') {
                    this.oh_no_.setVisible(true);
                    this.your__racer__lost__.setVisible(true);
                    this.tweens.add({
                        targets: [this.logo2, this.oh_no_, this.your__racer__lost__, this.play_button],
                        alpha: { from: 0.2, to: 1 },
                        duration: 500,
                    })
                }
                else if (type === 'deadlock') {
                    // TODO 
                    this.out_of_moves_.setVisible(true);
                    this.try_again_.setVisible(true);
                    this.tweens.add({
                        targets: [this.logo2, this.out_of_moves_, this.try_again_, this.play_button],
                        alpha: { from: 0.2, to: 1 },
                        duration: 500,
                    })
                }
                // breathing effect
                const playButtonScale = (this.currentGameLayoutState?.layout?.play_button?.scale || 0.6) * (this.currentGameLayoutState?.layoutScale || 1);
                this.tweens.add({
                    targets: this.play_button,
                    scale: playButtonScale * 1.05,
                    duration: 1000,
                    yoyo: true,
                    repeat: -1
                });
            }
        })
        this.tweens.add({
            targets: this.logo,
            alpha: 0,
            duration: 500,
            onComplete: () => {
                this.logo.setVisible(false);
            }
        })
    }

    cta() {
        let url = 'https://play.google.com/store/apps/details?id=com.brightpointstudios.apps.castle_royal';
        this.sound.play('button_click');
        this.time.delayedCall(350, () => {
            window.open(
                url,
            );
        });
    }

    getResponsiveLayoutState(gameSize = { width: this.scale.width, height: this.scale.height }) {
        const width = window.innerWidth || gameSize.width || this.scale.width;
        const height = window.innerHeight || gameSize.height || this.scale.height;
        const isLandscape = width > height;
        const layout = isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;
        const baseSize = isLandscape ? this.BASE_LANDSCAPE : this.BASE_PORTRAIT;
        const resizeScaleX = width / baseSize.width;
        const resizeScaleY = height / baseSize.height;
        const layoutScale = Math.min(width / baseSize.width, height / baseSize.height);
        const offsetX = (width - baseSize.width * layoutScale) / 2;
        const offsetY = (height - baseSize.height * layoutScale) / 2;

        return {
            width,
            height,
            isLandscape,
            layout,
            baseSize,
            layoutScale,
            offsetX,
            offsetY,
            resizeScaleX,
            resizeScaleY,
        };
    }

    toScreenX(x, state = this.currentGameLayoutState) {
        if (!state) return x;
        return x * state.resizeScaleX;
    }

    toScreenY(y, state = this.currentGameLayoutState) {
        if (!state) return y;
        return y * state.resizeScaleY;
    }

    toContainerLocalX(x, containerX, state = this.currentGameLayoutState) {
        if (!state) return x - containerX;
        const scale = state.layoutScale || 1;
        return ((x - containerX) * state.resizeScaleX) / scale;
    }

    toContainerLocalY(y, containerY, state = this.currentGameLayoutState) {
        if (!state) return y - containerY;
        const scale = state.layoutScale || 1;
        return ((y - containerY) * state.resizeScaleY) / scale;
    }

    applyResponsiveLayoutItem(target, item, state = this.currentGameLayoutState) {
        if (!target || !item || !state) return;

        const x = this.toScreenX(item.x, state);
        const y = this.toScreenY(item.y, state);
        const scale = item.scale !== undefined ? item.scale * state.layoutScale : undefined;

        target.setPosition(x, y).setRotation(item.angle || 0);
        if (scale !== undefined) target.setScale(scale);
        if (item.alpha !== undefined) target.setAlpha(item.alpha);
        if (item.depth) target.setDepth(item.depth);
    }

    applyRoadBackgroundLayoutItem(target, item, state = this.currentGameLayoutState) {
        if (!target || !item || !state) return;

        const x = item.x * state.resizeScaleX;
        const y = item.y * state.resizeScaleY;

        target.setPosition(x, y).setRotation(item.angle || 0);
        if (item.scale !== undefined) {
            target.setScale(item.scale * state.resizeScaleX, item.scale * state.resizeScaleY);
        }
        if (item.alpha !== undefined) target.setAlpha(item.alpha);
        if (item.depth) target.setDepth(item.depth);
    }

    updateTalonContainerLayout(state = this.currentGameLayoutState) {
        if (!state || !this.talonContainer || !this.talon || !this.spades_a) return;

        const layout = state.layout;
        const talonLayout = layout.talon;
        const cardLayout = layout.spades_a;

        this.talonContainer
            .setPosition(this.toScreenX(talonLayout.x, state), this.toScreenY(talonLayout.y, state))
            .setScale(state.layoutScale);

        if (layout.talonContainer?.depth) {
            this.talonContainer.setDepth(layout.talonContainer.depth);
        }

        this.talon
            .setPosition(0, 0)
            .setScale(talonLayout.scale || 1)
            .setDepth(talonLayout.depth || 0);

        this.spades_a
            .setPosition(
                this.toContainerLocalX(cardLayout.x, talonLayout.x, state),
                this.toContainerLocalY(cardLayout.y, talonLayout.y, state)
            )
            .setScale(cardLayout.scale || 1)
            .setDepth(cardLayout.depth || 0);
    }

    updateCardContainerLayout(state = this.currentGameLayoutState) {
        if (!state || !this.cardContainer) return;

        const layout = state.layout;
        const containerLayout = layout.cardContainer || { x: 0, y: 0, depth: 10 };
        const stackCardSpacing = 0.72;

        this.cardContainer
            .setPosition(this.toScreenX(containerLayout.x, state), this.toScreenY(containerLayout.y, state))
            .setScale(state.layoutScale);

        if (containerLayout.depth) {
            this.cardContainer.setDepth(containerLayout.depth);
        }

        allCards.forEach((key) => {
            if (key === 'spades_a' || !this[key] || !layout[key]) return;
            if (this.playedCards && this.playedCards.has(key)) return;

            const cardLayout = layout[key];
            const stack = this.allRowsCards?.find(cards => cards.includes(key));
            const stackCenterLayout = stack && layout[stack[2]];
            const cardX = stackCenterLayout
                ? stackCenterLayout.x + (cardLayout.x - stackCenterLayout.x) * stackCardSpacing
                : cardLayout.x;

            this[key]
                .setPosition(
                    this.toContainerLocalX(cardX, containerLayout.x, state),
                    this.toContainerLocalY(cardLayout.y, containerLayout.y, state)
                )
                .setScale(cardLayout.scale || 1)
                .setDepth(cardLayout.depth || 0);
        });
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
        const state = this.getResponsiveLayoutState(gameSize);
        const layout = state.layout;
        this.isLandscape = state.isLandscape;
        this.currentGameLayoutState = state;

        for (const key in layout) {
            if (this[key] && layout.hasOwnProperty(key)) {
                if (['cardContainer', 'talonContainer', 'talon', 'spades_a'].includes(key) || (allCards.includes(key) && key !== 'spades_a')) {
                    continue;
                }
                if (['bg_top_copy', 'bg_bottom', 'road_lanes_1', 'road_lanes_2'].includes(key)) {
                    this.applyRoadBackgroundLayoutItem(this[key], layout[key], state);
                    continue;
                }
                if (key === 'finish_line') {
                    const baseScale = layout[key].scale || 1;
                    const roadLaneLayout = layout.road_lanes_1 || layout.road_lanes_2;
                    const roadLaneHeight = roadLaneLayout
                        ? this.road_lanes_1.height * (roadLaneLayout.scale || 1) * state.resizeScaleY
                        : state.height * 0.5;
                    const fitScale = roadLaneHeight / this[key].height;
                    const halfWidth = (this[key].width * fitScale) / 2;
                    const halfHeight = (this[key].height * fitScale) / 2;
                    const padding = 8;
                    const x = Phaser.Math.Clamp(
                        this.toScreenX(layout[key].x, state),
                        halfWidth + padding,
                        state.width - halfWidth - padding
                    );
                    const y = Phaser.Math.Clamp(
                        this.toScreenY(layout[key].y, state),
                        halfHeight + padding,
                        state.height - halfHeight - padding
                    );

                    this[key]
                        .setPosition(x, y)
                        .setRotation(layout[key].angle || 0)
                        .setScale(fitScale);
                    if (layout[key].alpha !== undefined) this[key].setAlpha(layout[key].alpha);
                    if (layout[key].depth) this[key].setDepth(layout[key].depth);
                    continue;
                }
                if (this.playedCards && this.playedCards.has(key)) {
                    const destLayout = layout['spades_a'];
                    this.applyResponsiveLayoutItem(this[key], destLayout, state);
                }
                else if (['green_car', 'red_car', 'blue_car'].includes(key)) {
                    if (this[key].idleTween) {
                        this[key].idleTween.stop();
                    }
                    this.applyResponsiveLayoutItem(this[key], layout[key], state);
                }
                else {
                    this.applyResponsiveLayoutItem(this[key], layout[key], state);
                }
            }
        }
        if (!this.isCardContainerEntering) {
            this.updateCardContainerLayout(state);
        }
        if (!this.isTalonEntering) {
            this.updateTalonContainerLayout(state);
        }
        if (this.playedCards) {
            const talonLayout = layout.talon;
            const cardLayout = layout.spades_a;
            this.playedCards.forEach((key) => {
                if (!this[key] || key === 'spades_a') return;
                this[key]
                    .setPosition(
                        this.toContainerLocalX(cardLayout.x, talonLayout.x, state),
                        this.toContainerLocalY(cardLayout.y, talonLayout.y, state)
                    )
                    .setScale(cardLayout.scale || 1);
            });
        }
        [this.blue_car, this.red_car, this.green_car].forEach(car => this.playIdle(car));
        if (this.handPointer) {
            this.handPointer.setScale(0.5);
        }
        this.syncHandPointerForLayoutChange();
        this.overlay?.setDisplaySize(state.width, state.height);
        this.updateCardBacksOverCards();
    }

}
