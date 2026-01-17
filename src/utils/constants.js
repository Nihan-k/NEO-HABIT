export const HABIT_TYPES = {
    CHECKBOX: 'checkbox',
    COUNT: 'count',
    TIME: 'time',
    DISTANCE: 'distance',
    CUSTOM: 'custom'
};

export const XP_VALUES = {
    [HABIT_TYPES.CHECKBOX]: 10,
    [HABIT_TYPES.COUNT]: 15,
    [HABIT_TYPES.TIME]: 1, // per minute
    [HABIT_TYPES.DISTANCE]: 20, // per unit
    [HABIT_TYPES.CUSTOM]: 10
};

export const STREAK_MULTIPLIERS = [
    { days: 14, multiplier: 2.5 },
    { days: 7, multiplier: 2 },
    { days: 3, multiplier: 1.5 },
    { days: 0, multiplier: 1 }
];

export const LEVEL_TITLES = [
    "Code Initiate", // 1-30
    "Habit Architect", // 31-60
    "Nexus Guardian", // 61-90
    "Apex Titan", // 91-120
    "Quantum Pioneer", // 121-150
    "Celestial Voyager" // 151+
];
