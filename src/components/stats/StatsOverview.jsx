import React from 'react';
import { useHabits } from '../../context/HabitContext';
import { calculateLevel, getTitle } from '../../utils/utils';
import { Zap, Crown } from 'lucide-react';

export default function StatsOverview() {
    const { userStats } = useHabits();
    const level = userStats.level;
    const currentLevelXP = (level - 1) * 1000;
    const nextLevelXP = level * 1000;
    const progress = userStats.totalXP - currentLevelXP;
    const percent = Math.min(100, (progress / 1000) * 100);
    const title = getTitle(level);

    return (
        <div className="bg-cyber-card border border-cyber-primary/20 rounded-2xl p-6 relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-cyber-primary/20 transition-all duration-700"></div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-cyber-secondary font-bold tracking-wider text-sm uppercase">
                        <Crown size={16} />
                        <span>{title}</span>
                    </div>
                    <h2 className="text-4xl font-display font-bold text-white">
                        Level {level}
                    </h2>
                    <div className="flex items-center gap-2 text-cyber-muted text-sm">
                        <Zap size={14} className="text-yellow-400" />
                        <span>{userStats.totalXP.toLocaleString()} Total XP</span>
                    </div>
                </div>

                <div className="w-full md:w-1/2 space-y-2">
                    <div className="flex justify-between text-xs text-cyber-primary font-mono">
                        <span>{progress} / 1000 XP</span>
                        <span>{Math.floor(percent)}%</span>
                    </div>
                    <div className="h-4 bg-black/50 rounded-full overflow-hidden border border-white/10 relative">
                        <div
                            className="h-full bg-gradient-to-r from-cyber-primary to-cyber-secondary shadow-[0_0_10px_#22d3ee] transition-all duration-500"
                            style={{ width: `${percent}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                    </div>
                    <p className="text-right text-xs text-cyber-muted">
                        {1000 - progress} XP to next level
                    </p>
                </div>
            </div>
        </div>
    );
}
