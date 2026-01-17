import React from 'react';
import HabitList from '../habits/HabitList';
import StatsOverview from '../stats/StatsOverview';
import AchievementsList from '../gamification/AchievementsList';
import WeeklyHeatmap from '../stats/WeeklyHeatmap';
import BestHabits from '../stats/BestHabits';

export default function Dashboard() {
    return (
        <div className="grid gap-8">
            <StatsOverview />
            <AchievementsList />
            <div className="grid md:grid-cols-2 gap-4">
                <WeeklyHeatmap />
                <BestHabits />
            </div>
            <div className="bg-cyber-card/30 border border-white/5 rounded-2xl p-6">
                <HabitList />
            </div>
        </div>
    );
}
