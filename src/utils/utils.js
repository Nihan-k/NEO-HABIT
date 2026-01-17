import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function calculateLevel(xp) {
    return Math.floor(xp / 1000) + 1;
}

export function getTitle(level) {
    const cycle = Math.floor((level - 1) / 30);
    const titles = [
        "Code Initiate",
        "Habit Architect",
        "Nexus Guardian",
        "Apex Titan",
        "Quantum Pioneer",
        "Celestial Voyager",
        "Galactic Emperor",
        "Universal Entity"
    ];
    return titles[Math.min(cycle, titles.length - 1)];
}

export function getStreakMultiplier(streak) {
    if (streak >= 14) return 2.5;
    if (streak >= 7) return 2;
    if (streak >= 3) return 1.5;
    return 1;
}
