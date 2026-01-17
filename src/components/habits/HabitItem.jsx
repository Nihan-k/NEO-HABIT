import React, { useState } from 'react';
import { useHabits } from '../../context/HabitContext';
import { HABIT_TYPES, XP_VALUES } from '../../utils/constants';
import { Trash2, Check, Flame, Trophy } from 'lucide-react';
import { cn } from '../../utils/utils';

export default function HabitItem({ habit }) {
    const { deleteHabit, logHabit, logs } = useHabits();
    const [inputVal, setInputVal] = useState('');

    const today = new Date().toISOString().split('T')[0];
    const todayLog = logs.find(l => l.habitId === habit.id && l.date === today);
    const currentVal = todayLog ? todayLog.value : 0;

    const isCompleted = currentVal >= habit.dailyGoal;
    const progressPercent = Math.min(100, (currentVal / habit.dailyGoal) * 100);

    const handleLog = () => {
        if (habit.type === HABIT_TYPES.CHECKBOX) {
            if (!isCompleted) logHabit(habit.id, 1);
        } else {
            const val = parseFloat(inputVal);
            if (!isNaN(val) && val > 0) {
                logHabit(habit.id, val);
                setInputVal('');
            }
        }
    };

    return (
        <div className={cn(
            "relative group p-4 rounded-xl border transition-all duration-300 overflow-hidden",
            isCompleted
                ? "bg-cyber-card/80 border-cyber-success/50 shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                : "bg-cyber-card border-white/10 hover:border-cyber-primary/50"
        )}>
            {/* Background Progress Bar */}
            <div
                className="absolute bottom-0 left-0 h-1 bg-cyber-primary transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
            />

            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className={cn(
                        "font-bold text-lg",
                        isCompleted && "text-cyber-success"
                    )}>
                        {habit.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-cyber-muted mt-1">
                        <span className="flex items-center gap-1">
                            <Flame size={12} className={habit.streak > 0 ? "text-orange-500" : ""} />
                            {habit.streak} day streak
                        </span>
                        <span className="flex items-center gap-1">
                            <Trophy size={12} className="text-yellow-500" />
                            {habit.type === HABIT_TYPES.CHECKBOX ? XP_VALUES.CHECKBOX : 'Var'} XP
                        </span>
                    </div>
                </div>

                <button
                    onClick={() => deleteHabit(habit.id)}
                    className="text-cyber-muted hover:text-cyber-danger opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <Trash2 size={18} />
                </button>
            </div>

            <div className="flex items-center justify-between mt-4">
                <div className="text-sm">
                    <span className="text-white font-mono">{currentVal}</span>
                    <span className="text-cyber-muted mx-1">/</span>
                    <span className="text-cyber-muted">{habit.dailyGoal}
                        {habit.type === HABIT_TYPES.TIME ? ' min' :
                            habit.type === HABIT_TYPES.DISTANCE ? ' km' : ''}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {habit.type !== HABIT_TYPES.CHECKBOX && (
                        <input
                            type="number"
                            value={inputVal}
                            onChange={(e) => setInputVal(e.target.value)}
                            placeholder="Qty"
                            className="w-16 bg-cyber-background border border-white/20 rounded px-2 py-1 text-sm focus:border-cyber-primary focus:outline-none"
                        />
                    )}

                    <button
                        onClick={handleLog}
                        disabled={isCompleted && habit.type === HABIT_TYPES.CHECKBOX}
                        className={cn(
                            "btn-primary py-1 px-3 text-sm flex items-center gap-1",
                            isCompleted && habit.type === HABIT_TYPES.CHECKBOX && "opacity-50 cursor-not-allowed bg-cyber-success text-black"
                        )}
                    >
                        {isCompleted && habit.type === HABIT_TYPES.CHECKBOX ? <Check size={16} /> : <PlusIcon habitType={habit.type} />}
                        {habit.type === HABIT_TYPES.CHECKBOX ? (isCompleted ? "Done" : "Check") : "Log"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function PlusIcon({ habitType }) {
    // Simple conditional icon or text
    return null;
}
