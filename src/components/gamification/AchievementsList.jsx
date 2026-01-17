import React from 'react';
import { useHabits } from '../../context/HabitContext';
import { Medal } from 'lucide-react';

export default function AchievementsList() {
    const { feats } = useHabits();

    if (feats.length === 0) return null;

    return (
        <div className="bg-cyber-card border border-white/10 rounded-xl p-4">
            <h3 className="text-white font-display font-bold mb-4 flex items-center gap-2">
                <Medal className="text-yellow-400" size={20} />
                Achievements Unlocked
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {feats.map(badge => (
                    <div key={badge.id} className="bg-black/40 p-3 rounded-lg border border-white/5 flex flex-col items-center text-center animate-in zoom-in duration-300">
                        <div className="text-3xl mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{badge.icon}</div>
                        <div className="font-bold text-sm text-cyber-primary">{badge.name}</div>
                        <div className="text-xs text-cyber-muted mt-1">{badge.description}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
