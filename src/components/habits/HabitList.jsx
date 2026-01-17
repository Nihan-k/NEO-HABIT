import React, { useState } from 'react';
import { useHabits } from '../../context/HabitContext';
import HabitItem from './HabitItem';
import AddHabitForm from './AddHabitForm';
import { Plus } from 'lucide-react';

export default function HabitList() {
    const { habits } = useHabits();
    const [isAdding, setIsAdding] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-display font-semibold flex items-center gap-2">
                    <span className="w-2 h-8 bg-cyber-secondary rounded-full shadow-[0_0_10px_#d946ef]"></span>
                    Active Protocols
                </h2>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} />
                    <span>New Protocol</span>
                </button>
            </div>

            {isAdding && (
                <div className="mb-6 p-4 border border-cyber-primary/30 rounded-xl bg-cyber-card/50 backdrop-blur animate-in fade-in slide-in-from-top-4">
                    <AddHabitForm onClose={() => setIsAdding(false)} />
                </div>
            )}

            <div className="grid gap-4">
                {habits.length === 0 ? (
                    <div className="text-center py-12 text-cyber-muted border border-dashed border-cyber-muted/30 rounded-xl">
                        <p>No active protocols found. Initialize new habit sequence.</p>
                    </div>
                ) : (
                    habits.map(habit => (
                        <HabitItem key={habit.id} habit={habit} />
                    ))
                )}
            </div>
        </div>
    );
}
