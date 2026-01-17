import React from 'react';
import { useHabits } from '../../context/HabitContext';
import { Flame } from 'lucide-react';

export default function BestHabits() {
    const { habits } = useHabits();

    // Sort by streak (simplest "performance" metric)
    const sortedHabits = [...habits].sort((a, b) => b.streak - a.streak).slice(0, 3);

    if (sortedHabits.length === 0) return null;

    return (
        <div className="bg-cyber-card border border-white/10 rounded-xl p-4">
            <h3 className="text-white font-display font-bold mb-4 flex items-center gap-2">
                <Flame className="text-orange-500" size={20} />
                Top Streaks
            </h3>
            <div className="space-y-3">
                {sortedHabits.map(habit => (
                    <div key={habit.id} className="flex items-center justify-between p-2 bg-black/20 rounded border border-white/5">
                        <span className="font-bold text-sm">{habit.title}</span>
                        <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500" style={{ width: `${Math.min(100, habit.streak * 5)}%` }}></div>
                            </div>
                            <span className="text-xs text-orange-400 font-mono">{habit.streak}d</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
