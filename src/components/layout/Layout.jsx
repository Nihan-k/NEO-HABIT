import React from 'react';
import { useSound } from '../../context/SoundContext';
import { Volume2, VolumeX } from 'lucide-react';
import BadgePopup from '../gamification/BadgePopup';

export default function Layout({ children }) {
    const { isMuted, toggleMute } = useSound();

    return (
        <div className="min-h-screen bg-cyber-background text-white p-4 md:p-8 font-sans selection:bg-cyber-primary selection:text-black">
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="flex justify-between items-center border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary filter drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                            NEO-HABIT
                        </h1>
                        <p className="text-cyber-muted text-sm tracking-widest uppercase mt-1">Daily Optimization Protocol</p>
                    </div>
                    <div className="flex gap-4 items-center">
                        <button
                            onClick={toggleMute}
                            className="p-2 text-cyber-primary hover:bg-white/5 rounded-full transition-colors relative group"
                            title={isMuted ? "Unmute" : "Mute"}
                        >
                            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                {isMuted ? "Sound Off" : "Sound On"}
                            </span>
                        </button>
                    </div>

                </header>
                <main>
                    {children}
                </main>
            </div >
            <BadgePopup />
        </div >
    );
}
