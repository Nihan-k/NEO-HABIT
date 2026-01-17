import React, { createContext, useContext, useState, useEffect } from 'react';

const SoundContext = createContext();

export function SoundProvider({ children }) {
    const [isMuted, setIsMuted] = useState(() => {
        return localStorage.getItem('soundMuted') === 'true';
    });

    useEffect(() => {
        localStorage.setItem('soundMuted', isMuted);
    }, [isMuted]);

    const playTone = (freq, type = 'sine', duration = 0.1, delay = 0) => {
        if (isMuted) return;
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

        gain.gain.setValueAtTime(0.1, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
    };

    const playCompleteSound = () => {
        playTone(600, 'sine', 0.1);
        playTone(800, 'sine', 0.2, 0.1);
    };

    const playLevelUpSound = () => {
        playTone(400, 'square', 0.1);
        playTone(500, 'square', 0.1, 0.1);
        playTone(600, 'square', 0.1, 0.2);
        playTone(800, 'square', 0.4, 0.3);
    };

    const playUnlockSound = () => {
        playTone(500, 'triangle', 0.1);
        playTone(1000, 'triangle', 0.3, 0.1);
    };

    const toggleMute = () => setIsMuted(prev => !prev);

    return (
        <SoundContext.Provider value={{ isMuted, toggleMute, playCompleteSound, playLevelUpSound, playUnlockSound }}>
            {children}
        </SoundContext.Provider>
    );
}

export function useSound() {
    return useContext(SoundContext);
}
