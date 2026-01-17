import React from 'react';
import { useHabits } from '../../context/HabitContext';
import { cn } from '../../utils/utils';

export default function WeeklyHeatmap() {
    const { logs } = useHabits();

    // Get last 7 days
    const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d;
    });

    // Calculate completion % for each day
    // This is tricky without "total active habits on that day". 
    // Simplified: Count logs vs current habit count (imperfect but works for MVP)
    // Or better: Just show "active days" (any log present?).
    // Spec: "Visual calendar showing active days and completion history"

    const getDayStatus = (date) => {
        const dateStr = date.toISOString().split('T')[0];
        const dayLogs = logs.filter(l => l.date === dateStr && l.value > 0);
        // If we have any logs, show activity intensity?
        if (dayLogs.length === 0) return 0;
        if (dayLogs.length < 3) return 1;
        if (dayLogs.length < 5) return 2;
        return 3;
    };

    return (
        <div className="bg-cyber-card border border-white/10 rounded-xl p-4">
            <h3 className="text-white font-display font-bold mb-4">Activity Log (7 Days)</h3>
            <div className="flex justify-between items-end gap-2">
                {days.map((day, i) => {
                    const status = getDayStatus(day);
                    const intensityClass = [
                        "bg-cyber-muted/20",
                        "bg-cyber-primary/30",
                        "bg-cyber-primary/60",
                        "bg-cyber-primary shadow-[0_0_10px_#22d3ee]",
                    ][status];

                    return (
                        <div key={i} className="flex flex-col items-center gap-2 w-full">
                            <div className={cn(
                                "w-full rounded-md transition-all duration-500",
                                intensityClass,
                                status > 0 ? "h-16" : "h-8" // visual varying height
                            )}></div>
                            <span className="text-xs text-cyber-muted font-mono">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
