import { BASE_CARD_ARR } from '../data/symbols';
import { LevelConfig, levelNumber } from '../models/level-config.model';

/** הגדרות כל רמה, לפי מספר הרמה. */
export const LEVELS: Record<levelNumber, LevelConfig> = {
    1: { level: 1, numPairs: 6, timeLimit: 30 },
    2: { level: 2, numPairs: 12, timeLimit: 60 },
    3: { level: 3, numPairs: 20, timeLimit: 120 },
};

export const POINTS_BY_THIRD = {
    firstThird: 15,
    secondThird: 10,
    lastThird: 5
} as const;


export const MISMATCH_DELAY_MS = 1000;

export const BACK_CARD_ICON = '❔';

