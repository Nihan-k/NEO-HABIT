import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateLevel, getStreakMultiplier } from '../utils/utils';
import { XP_VALUES, HABIT_TYPES } from '../utils/constants';
import { useSound } from './SoundContext';

const HabitContext = createContext();

export function HabitProvider({ children }) {
    const { playCompleteSound, playLevelUpSound, playUnlockSound } = useSound();
    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('habits');
        return saved ? JSON.parse(saved) : [];
    });

    const [logs, setLogs] = useState(() => {
        const saved = localStorage.getItem('logs');
        return saved ? JSON.parse(saved) : [];
    });

    const [userStats, setUserStats] = useState(() => {
        const saved = localStorage.getItem('userStats');
        return saved ? JSON.parse(saved) : { xp: 0, level: 1, totalXP: 0 };
    });

    const [achievements, setAchievements] = useState(() => {
        const saved = localStorage.getItem('achievements');
        return saved ? JSON.parse(saved) : [];
    });

    const [popupQueue, setPopupQueue] = useState([]);

    useEffect(() => {
        localStorage.setItem('habits', JSON.stringify(habits));
    }, [habits]);

    useEffect(() => {
        localStorage.setItem('logs', JSON.stringify(logs));
    }, [logs]);

    useEffect(() => {
        localStorage.setItem('userStats', JSON.stringify(userStats));
    }, [userStats]);

    useEffect(() => {
        localStorage.setItem('achievements', JSON.stringify(achievements));
    }, [achievements]);

    const addHabit = (habit) => {
        setHabits(prev => [...prev, { ...habit, id: crypto.randomUUID(), createdAt: new Date().toISOString(), streak: 0 }]);
    };

    const deleteHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id));
    };

    const logHabit = (habitId, value = 1) => {
        const habit = habits.find(h => h.id === habitId);
        if (!habit) return;

        const today = new Date().toISOString().split('T')[0];
        const existingLog = logs.find(l => l.habitId === habitId && l.date === today);

        // Calculate XP
        let xpEarned = 0;
        if (habit.type === HABIT_TYPES.CHECKBOX) {
            if (existingLog) return; // Already checked
            xpEarned = XP_VALUES.CHECKBOX;
        } else if (habit.type === HABIT_TYPES.COUNT) {
            xpEarned = XP_VALUES.COUNT;
        } else if (habit.type === HABIT_TYPES.TIME) {
            // Value is minutes
            xpEarned = value * XP_VALUES.TIME;
        } else if (habit.type === HABIT_TYPES.DISTANCE) {
            xpEarned = value * XP_VALUES.DISTANCE;
        } else {
            xpEarned = XP_VALUES.CUSTOM;
        }

        // Apply multiplier
        const multiplier = getStreakMultiplier(habit.streak);
        const finalXP = Math.floor(xpEarned * multiplier);

        // Update Logs
        let newStreak = habit.streak;

        if (existingLog) {
            setLogs(prev => prev.map(l => l.habitId === habitId && l.date === today ? { ...l, value: l.value + value } : l));
            // Check if goal met now?
        } else {
            setLogs(prev => [...prev, { habitId, date: today, value }]);

            // Update streak only if daily goal is met?
            // Spec: "Users manually check off... Display progress".
            // Spec: "Missing a day resets...".
            // Simplification: Increment streak if first log of the day?
            // Or only if goal reached? usually habit apps count "completion".
            // Let's assume streak increments when goal is reached.
            const isGoalMet = (value) >= habit.dailyGoal;
            // But we just added value.

            // We need to check if goal is met AFTER update.
            // But simpler: if type is Checkbox, goal is 1. Value is 1. Goal met.
            // If type count, might not be met.
            // Current implementation of Checkbox passes 1.
        }

        // Update User Stats
        setUserStats(prev => {
            const newTotalXP = prev.totalXP + finalXP;
            const newLevel = calculateLevel(newTotalXP);
            if (newLevel > prev.level) {
                playLevelUpSound();
            }
            // totalCompletions is updated later when goal is confirmed met for the first time today.
            return { ...prev, totalXP: newTotalXP, level: newLevel };
        });

        // Check Goal Completion for Streak
        // We need to know the total value for today to determine completion.
        // Since state update is async, we calculate manually.
        const currentTotal = existingLog ? existingLog.value + value : value;
        if (currentTotal >= habit.dailyGoal) {
            const wasMet = existingLog ? existingLog.value >= habit.dailyGoal : false;
            if (!wasMet) { // Goal just met
                playCompleteSound();
                newStreak += 1;
                setHabits(prev => prev.map(h => h.id === habitId ? { ...h, streak: newStreak } : h));

                // Update completions since we confirmed it's a new day completion
                setUserStats(prev => ({ ...prev, totalCompletions: (prev.totalCompletions || 0) + 1 }));

                checkAchievements(newStreak, userStats.totalXP + finalXP, (userStats.totalCompletions || 0) + 1);
            } else {
                checkAchievements(habit.streak, userStats.totalXP + finalXP, userStats.totalCompletions || 0); // Check XP badges even if no streak change
            }
        } else {
            checkAchievements(habit.streak, userStats.totalXP + finalXP, userStats.totalCompletions || 0);
        }
    };

    const checkAchievements = (streak, totalXP, totalCompletions) => {
        const newBadges = [];
        const earnedIds = new Set(achievements.map(a => a.id));

        // XP Badges
        if (totalXP >= 100 && !earnedIds.has('xp-100')) newBadges.push({ id: 'xp-100', name: 'Novice', icon: '🌱', description: 'Earned 100 XP' });
        if (totalXP >= 1000 && !earnedIds.has('xp-1000')) newBadges.push({ id: 'xp-1000', name: 'Rookie', icon: '⭐', description: 'Reached Level 2 (1000 XP)' });

        // Streak Badges
        if (streak >= 3 && !earnedIds.has('streak-3')) newBadges.push({ id: 'streak-3', name: 'Consistency', icon: '🔥', description: '3 Day Streak' });
        if (streak >= 7 && !earnedIds.has('streak-7')) newBadges.push({ id: 'streak-7', name: 'Unstoppable', icon: '⚡', description: '7 Day Streak' });
        if (streak >= 14 && !earnedIds.has('streak-14')) newBadges.push({ id: 'streak-14', name: 'Habit Master', icon: '🛡️', description: '14 Day Streak' });

        // Completion Badges
        if (totalCompletions >= 1 && !earnedIds.has('first-step')) newBadges.push({ id: 'first-step', name: 'First Step', icon: '🦶', description: 'Completed your first habit' });
        if (totalCompletions >= 10 && !earnedIds.has('comp-10')) newBadges.push({ id: 'comp-10', name: 'Tenfold', icon: '🔟', description: '10 Habits Completed' });
        if (totalCompletions >= 50 && !earnedIds.has('comp-50')) newBadges.push({ id: 'comp-50', name: 'Discipline', icon: '🧘', description: '50 Habits Completed' });

        if (newBadges.length > 0) {
            setAchievements(prev => [...prev, ...newBadges]);
            setPopupQueue(prev => [...prev, ...newBadges]);
            playUnlockSound();
        }
    };

    // Check streaks on load
    useEffect(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        setHabits(prevHabits => {
            let changed = false;
            const updated = prevHabits.map(h => {
                // If streak is 0, nothing to reset
                if (h.streak === 0) return h;

                // Find log for yesterday or today
                const hasLogYesterday = logs.some(l => l.habitId === h.id && l.date === yesterdayStr && l.value >= h.dailyGoal);
                const hasLogToday = logs.some(l => l.habitId === h.id && l.date === today.toISOString().split('T')[0] && l.value >= h.dailyGoal);

                // If logged today, streak is safe (or even increased already).
                // If logged yesterday, streak is safe (waiting for today).
                // If neither, streak broken?

                // Wait. If I log today, `hasLogToday` is true.
                // If I haven't logged today yet, but I logged yesterday, `hasLogYesterday` is true. Streak is safe.
                // If I logged neither yesterday nor today... Streak broken!

                if (!hasLogYesterday && !hasLogToday) {
                    // check if last log was even older?
                    // Yes, if neither yest nor today, it means gap > 1 day.
                    changed = true;
                    return { ...h, streak: 0 };
                }
                return h;
            });
            return changed ? updated : prevHabits;
        });
    }, [logs]); // Run when logs loaded? Or just once? logs dependency might cause loop if we modify logs?
    // We modify habits here. logs input.

    const shiftPopupQueue = () => {
        setPopupQueue(prev => prev.slice(1));
    };

    return (
        <HabitContext.Provider value={{ habits, logs, userStats, feats: achievements, popupQueue, shiftPopupQueue, addHabit, deleteHabit, logHabit }}>
            {children}
        </HabitContext.Provider>
    );
}

export function useHabits() {
    return useContext(HabitContext);
}
