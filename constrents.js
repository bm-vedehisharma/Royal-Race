const cardRows = {
    GREEN: [
        // Row 1 - index 0
        ['heart_3', 'diamonds_5', 'spades_2'],
        ['clubs_9', 'heart_9', 'heart_8'],
        ['heart_j', 'heart_k', 'spades_10'],

        // Row 2 - index 1
        ['spades_6', 'clubs_8', 'heart_4'],
        ['diamonds_2', 'diamonds_j', 'diamonds_7'],
        ['spades_j2', 'heart_10', 'clubs_10'],

        // Row 3 - index 2
        ['clubs_5', 'spades_7', 'clubs_4'],
        ['spades_j', 'clubs_q', 'diamonds_9'],
        ['diamonds_10', 'clubs_j', 'diamonds_q'],
    ],
    RED: [
        // Row 1 - index 0
        ['spades_6', 'clubs_8', 'heart_4'],
        ['diamonds_2', 'diamonds_j', 'diamonds_7'],
        ['spades_j2', 'heart_10', 'clubs_10'],

        // Row 2 - index 1
        ['heart_3', 'diamonds_5', 'spades_2'],
        ['clubs_9', 'heart_9', 'heart_8'],
        ['heart_j', 'heart_k', 'spades_10'],

        // Row 3 - index 2
        ['clubs_5', 'spades_7', 'clubs_4'],
        ['spades_j', 'clubs_q', 'diamonds_9'],
        ['diamonds_10', 'clubs_j', 'diamonds_q'],
    ],
    BLUE: [
        // Row 1 - index 0
        ['clubs_5', 'spades_7', 'clubs_4'],
        ['spades_j', 'clubs_q', 'diamonds_9'],
        ['diamonds_10', 'clubs_j', 'diamonds_q'],

        // Row 2 - index 1
        ['spades_6', 'clubs_8', 'heart_4'],
        ['diamonds_2', 'diamonds_j', 'diamonds_7'],
        ['spades_j2', 'heart_10', 'clubs_10'],

        // Row 3 - index 2
        ['heart_3', 'diamonds_5', 'spades_2'],
        ['clubs_9', 'heart_9', 'heart_8'],
        ['heart_j', 'heart_k', 'spades_10'],
    ],
}


const carPos_LANDSCAPE = {
    GREEN: {
        // R1
        heart_3: { x: 650, y: 410, scale: 0.2 },
        diamonds_5: { x: 750, y: 410, scale: 0.2 },
        spades_2: { x: 700, y: 420, scale: 0.2 },

        clubs_9: { x: 920, y: 410, scale: 0.2 },
        heart_9: { x: 1020, y: 410, scale: 0.2 },
        heart_8: { x: 970, y: 420, scale: 0.2 },

        heart_j: { x: 1190, y: 410, scale: 0.2 },
        heart_k: { x: 1290, y: 410, scale: 0.2 },
        spades_10: { x: 1240, y: 420, scale: 0.2 },


        // R2
        spades_6: { x: 650, y: 540, scale: 0.2 },
        clubs_8: { x: 750, y: 540, scale: 0.2 },
        heart_4: { x: 700, y: 550, scale: 0.2 },

        diamonds_2: { x: 920, y: 540, scale: 0.2 },
        diamonds_j: { x: 1020, y: 540, scale: 0.2 },
        diamonds_7: { x: 970, y: 550, scale: 0.2 },

        spades_j2: { x: 1190, y: 540, scale: 0.2 },
        heart_10: { x: 1290, y: 540, scale: 0.2 },
        clubs_10: { x: 1240, y: 550, scale: 0.2 },


        // R3
        clubs_5: { x: 650, y: 670, scale: 0.2 },
        spades_7: { x: 750, y: 670, scale: 0.2 },
        clubs_4: { x: 700, y: 680, scale: 0.2 },

        spades_j: { x: 920, y: 670, scale: 0.2 },
        clubs_q: { x: 1020, y: 670, scale: 0.2 },
        diamonds_9: { x: 970, y: 680, scale: 0.2 },

        diamonds_10: { x: 1190, y: 670, scale: 0.2 },
        clubs_j: { x: 1290, y: 670, scale: 0.2 },
        diamonds_q: { x: 1240, y: 680, scale: 0.2 },
    },
    RED: {
        // R1
        spades_6: { x: 650, y: 410, scale: 0.2 },
        clubs_8: { x: 750, y: 410, scale: 0.2 },
        heart_4: { x: 700, y: 420, scale: 0.2 },

        diamonds_2: { x: 920, y: 410, scale: 0.2 },
        diamonds_j: { x: 1020, y: 410, scale: 0.2 },
        diamonds_7: { x: 970, y: 420, scale: 0.2 },

        spades_j2: { x: 1190, y: 410, scale: 0.2 },
        heart_10: { x: 1290, y: 410, scale: 0.2 },
        clubs_10: { x: 1240, y: 420, scale: 0.2 },


        // R2
        heart_3: { x: 650, y: 540, scale: 0.2 },
        diamonds_5: { x: 750, y: 540, scale: 0.2 },
        spades_2: { x: 700, y: 550, scale: 0.2 },

        clubs_9: { x: 920, y: 540, scale: 0.2 },
        heart_9: { x: 1020, y: 540, scale: 0.2 },
        heart_8: { x: 970, y: 550, scale: 0.2 },

        heart_j: { x: 1190, y: 540, scale: 0.2 },
        heart_k: { x: 1290, y: 540, scale: 0.2 },
        spades_10: { x: 1240, y: 550, scale: 0.2 },


        // R3
        clubs_5: { x: 650, y: 670, scale: 0.2 },
        spades_7: { x: 750, y: 670, scale: 0.2 },
        clubs_4: { x: 700, y: 680, scale: 0.2 },

        spades_j: { x: 920, y: 670, scale: 0.2 },
        clubs_q: { x: 1020, y: 670, scale: 0.2 },
        diamonds_9: { x: 970, y: 680, scale: 0.2 },

        diamonds_10: { x: 1190, y: 670, scale: 0.2 },
        clubs_j: { x: 1290, y: 670, scale: 0.2 },
        diamonds_q: { x: 1240, y: 680, scale: 0.2 },
    },
    BLUE: {
        // R1
        clubs_5: { x: 650, y: 410, scale: 0.2 },
        spades_7: { x: 750, y: 410, scale: 0.2 },
        clubs_4: { x: 700, y: 420, scale: 0.2 },

        spades_j: { x: 920, y: 410, scale: 0.2 },
        clubs_q: { x: 1020, y: 410, scale: 0.2 },
        diamonds_9: { x: 970, y: 420, scale: 0.2 },

        diamonds_10: { x: 1190, y: 410, scale: 0.2 },
        clubs_j: { x: 1290, y: 410, scale: 0.2 },
        diamonds_q: { x: 1240, y: 420, scale: 0.2 },


        // R2
        spades_6: { x: 650, y: 540, scale: 0.2 },
        clubs_8: { x: 750, y: 540, scale: 0.2 },
        heart_4: { x: 700, y: 550, scale: 0.2 },

        diamonds_2: { x: 920, y: 540, scale: 0.2 },
        diamonds_j: { x: 1020, y: 540, scale: 0.2 },
        diamonds_7: { x: 970, y: 550, scale: 0.2 },

        spades_j2: { x: 1190, y: 540, scale: 0.2 },
        heart_10: { x: 1290, y: 540, scale: 0.2 },
        clubs_10: { x: 1240, y: 550, scale: 0.2 },


        // R3
        heart_3: { x: 650, y: 670, scale: 0.2 },
        diamonds_5: { x: 750, y: 670, scale: 0.2 },
        spades_2: { x: 700, y: 680, scale: 0.2 },

        clubs_9: { x: 920, y: 670, scale: 0.2 },
        heart_9: { x: 1020, y: 670, scale: 0.2 },
        heart_8: { x: 970, y: 680, scale: 0.2 },

        heart_j: { x: 1190, y: 670, scale: 0.2 },
        heart_k: { x: 1290, y: 670, scale: 0.2 },
        spades_10: { x: 1240, y: 680, scale: 0.2 },

    },
}
const carPos_PORTRAIT = {
    GREEN: {
        // R1
        heart_3: { x: 290, y: 820, scale: 0.2 },
        diamonds_5: { x: 390, y: 820, scale: 0.2 },
        spades_2: { x: 340, y: 830, scale: 0.2 },

        clubs_9: { x: 490, y: 820, scale: 0.2 },
        heart_9: { x: 590, y: 820, scale: 0.2 },
        heart_8: { x: 540, y: 830, scale: 0.2 },

        heart_j: { x: 690, y: 820, scale: 0.2 },
        heart_k: { x: 790, y: 820, scale: 0.2 },
        spades_10: { x: 740, y: 830, scale: 0.2 },


        // R2
        spades_6: { x: 290, y: 950, scale: 0.2 },
        clubs_8: { x: 390, y: 950, scale: 0.2 },
        heart_4: { x: 340, y: 960, scale: 0.2 },

        diamonds_2: { x: 490, y: 950, scale: 0.2 },
        diamonds_j: { x: 590, y: 950, scale: 0.2 },
        diamonds_7: { x: 540, y: 960, scale: 0.2 },

        spades_j2: { x: 690, y: 950, scale: 0.2 },
        heart_10: { x: 790, y: 950, scale: 0.2 },
        clubs_10: { x: 740, y: 960, scale: 0.2 },


        // R3
        clubs_5: { x: 290, y: 1080, scale: 0.2 },
        spades_7: { x: 390, y: 1080, scale: 0.2 },
        clubs_4: { x: 340, y: 1090, scale: 0.2 },

        spades_j: { x: 490, y: 1080, scale: 0.2 },
        clubs_q: { x: 590, y: 1080, scale: 0.2 },
        diamonds_9: { x: 540, y: 1090, scale: 0.2 },

        diamonds_10: { x: 690, y: 1080, scale: 0.2 },
        clubs_j: { x: 790, y: 1080, scale: 0.2 },
        diamonds_q: { x: 740, y: 1090, scale: 0.2 },
    },
    RED: {
        // R1
        spades_6: { x: 290, y: 820, scale: 0.2 },
        clubs_8: { x: 390, y: 820, scale: 0.2 },
        heart_4: { x: 340, y: 830, scale: 0.2 },

        diamonds_2: { x: 490, y: 820, scale: 0.2 },
        diamonds_j: { x: 590, y: 820, scale: 0.2 },
        diamonds_7: { x: 540, y: 830, scale: 0.2 },

        spades_j2: { x: 690, y: 820, scale: 0.2 },
        heart_10: { x: 790, y: 820, scale: 0.2 },
        clubs_10: { x: 740, y: 830, scale: 0.2 },


        // R2
        heart_3: { x: 290, y: 950, scale: 0.2 },
        diamonds_5: { x: 390, y: 950, scale: 0.2 },
        spades_2: { x: 340, y: 960, scale: 0.2 },

        clubs_9: { x: 490, y: 950, scale: 0.2 },
        heart_9: { x: 590, y: 950, scale: 0.2 },
        heart_8: { x: 540, y: 960, scale: 0.2 },

        heart_j: { x: 690, y: 950, scale: 0.2 },
        heart_k: { x: 790, y: 950, scale: 0.2 },
        spades_10: { x: 740, y: 960, scale: 0.2 },


        // R3
        clubs_5: { x: 290, y: 1080, scale: 0.2 },
        spades_7: { x: 390, y: 1080, scale: 0.2 },
        clubs_4: { x: 340, y: 1090, scale: 0.2 },

        spades_j: { x: 490, y: 1080, scale: 0.2 },
        clubs_q: { x: 590, y: 1080, scale: 0.2 },
        diamonds_9: { x: 540, y: 1090, scale: 0.2 },

        diamonds_10: { x: 690, y: 1080, scale: 0.2 },
        clubs_j: { x: 790, y: 1080, scale: 0.2 },
        diamonds_q: { x: 740, y: 1090, scale: 0.2 },
    },
    BLUE: {
        // R1
        clubs_5: { x: 290, y: 820, scale: 0.2 },
        spades_7: { x: 390, y: 820, scale: 0.2 },
        clubs_4: { x: 340, y: 830, scale: 0.2 },

        spades_j: { x: 490, y: 820, scale: 0.2 },
        clubs_q: { x: 590, y: 820, scale: 0.2 },
        diamonds_9: { x: 540, y: 830, scale: 0.2 },

        diamonds_10: { x: 690, y: 820, scale: 0.2 },
        clubs_j: { x: 790, y: 820, scale: 0.2 },
        diamonds_q: { x: 740, y: 830, scale: 0.2 },


        // R2
        spades_6: { x: 290, y: 950, scale: 0.2 },
        clubs_8: { x: 390, y: 950, scale: 0.2 },
        heart_4: { x: 340, y: 960, scale: 0.2 },

        diamonds_2: { x: 490, y: 950, scale: 0.2 },
        diamonds_j: { x: 590, y: 950, scale: 0.2 },
        diamonds_7: { x: 540, y: 960, scale: 0.2 },

        spades_j2: { x: 690, y: 950, scale: 0.2 },
        heart_10: { x: 790, y: 950, scale: 0.2 },
        clubs_10: { x: 740, y: 960, scale: 0.2 },


        // R3
        heart_3: { x: 290, y: 1080, scale: 0.2 },
        diamonds_5: { x: 390, y: 1080, scale: 0.2 },
        spades_2: { x: 340, y: 1090, scale: 0.2 },

        clubs_9: { x: 490, y: 1080, scale: 0.2 },
        heart_9: { x: 590, y: 1080, scale: 0.2 },
        heart_8: { x: 540, y: 1090, scale: 0.2 },

        heart_j: { x: 690, y: 1080, scale: 0.2 },
        heart_k: { x: 790, y: 1080, scale: 0.2 },
        spades_10: { x: 740, y: 1090, scale: 0.2 },
    },
}