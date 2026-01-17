import React, { useState } from 'react';
import { useHabits } from '../../context/HabitContext';
import { HABIT_TYPES } from '../../utils/constants';

export default function AddHabitForm({ onClose }) {
    const { addHabit } = useHabits();
    const [formData, setFormData] = useState({
        title: '',
        type: HABIT_TYPES.CHECKBOX,
        dailyGoal: 1
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title) return;

        addHabit({
            ...formData,
            dailyGoal: Number(formData.dailyGoal)
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm text-cyber-muted mb-1">Habit Name</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-cyber-background border border-white/20 rounded p-2 focus:border-cyber-primary focus:outline-none"
                    placeholder="e.g. Morning Run"
                    autoFocus
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm text-cyber-muted mb-1">Type</label>
                    <select
                        value={formData.type}
                        onChange={e => setFormData({ ...formData, type: e.target.value, dailyGoal: e.target.value === HABIT_TYPES.CHECKBOX ? 1 : 0 })}
                        className="w-full bg-cyber-background border border-white/20 rounded p-2 focus:border-cyber-primary focus:outline-none"
                    >
                        <option value={HABIT_TYPES.CHECKBOX}>Checkbox</option>
                        <option value={HABIT_TYPES.COUNT}>Count</option>
                        <option value={HABIT_TYPES.TIME}>Time (min)</option>
                        <option value={HABIT_TYPES.DISTANCE}>Distance (km)</option>
                        <option value={HABIT_TYPES.CUSTOM}>Custom</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm text-cyber-muted mb-1">Daily Target</label>
                    <input
                        type="number"
                        value={formData.dailyGoal}
                        onChange={e => setFormData({ ...formData, dailyGoal: e.target.value })}
                        disabled={formData.type === HABIT_TYPES.CHECKBOX}
                        className="w-full bg-cyber-background border border-white/20 rounded p-2 focus:border-cyber-primary focus:outline-none disabled:opacity-50"
                    />
                </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded text-sm hover:bg-white/5 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="btn-primary"
                >
                    Initialize
                </button>
            </div>
        </form>
    );
}
