import React from 'react';
import { FiTrash2, FiClock } from 'react-icons/fi';

export default function SavedHabits({ habits, onSelect, onDelete }) {
  if (!habits || habits.length === 0) {
    return (
      <div className="text-center py-6">
        <p className="text-xs text-slate-400">No saved habits yet.</p>
        <p className="text-xs text-slate-500 mt-1">Generate a forecast to save it here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="label mb-3">Saved Habits</div>
      <div className="space-y-2 max-h-[300px] overflow-y-auto">
        {habits.map((h) => (
          <div
            key={h.id}
            className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
            onClick={() => onSelect(h)}
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{h.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                <FiClock size={10} />
                {h.minutes} min/day · {h.category}
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(h.id); }}
              className="p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0"
            >
              <FiTrash2 size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}