import React from 'react';
import { useHabits } from '../../context/HabitContext';
import { Medal, X } from 'lucide-react';
import { cn } from '../../utils/utils';

export default function BadgePopup() {
    const { popupQueue, shiftPopupQueue } = useHabits();

    if (popupQueue.length === 0) return null;

    const currentBadge = popupQueue[0];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={shiftPopupQueue}>
            <div
                className="bg-cyber-card border-2 border-cyber-secondary p-8 rounded-2xl max-w-sm w-full mx-4 text-center relative animate-in zoom-in duration-300 shadow-[0_0_50px_rgba(217,70,239,0.5)]"
                onClick={e => e.stopPropagation()} // Allow clicking content without closing? No, spec says "tap to skip"
            >
                <button onClick={shiftPopupQueue} className="absolute top-4 right-4 text-cyber-muted hover:text-white">
                    <X size={24} />
                </button>

                <div className="mb-6 relative inline-block">
                    <div className="absolute inset-0 bg-cyber-secondary blur-2xl opacity-50 animate-pulse"></div>
                    <div className="relative text-8xl transform hover:scale-110 transition-transform duration-500">
                        {currentBadge.icon}
                    </div>
                </div>

                <h2 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-secondary to-cyber-primary mb-2">
                    ACHIEVEMENT UNLOCKED
                </h2>

                <h3 className="text-xl font-bold text-white mb-2">
                    {currentBadge.name}
                </h3>

                <p className="text-cyber-muted mb-6">
                    {currentBadge.description}
                </p>

                <button
                    onClick={shiftPopupQueue}
                    className="btn-primary w-full shadow-[0_0_15px_#22d3ee] animate-pulse"
                >
                    CLAIM REWARD
                </button>
            </div>
        </div>
    );
}
