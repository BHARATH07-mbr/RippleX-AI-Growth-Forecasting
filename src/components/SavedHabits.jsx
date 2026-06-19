import React from 'react';
import { FiTrash2, FiClock, FiBookmark } from 'react-icons/fi';

const categoryIcons = {
  Reading: '📚', Coding: '💻',
  'Fitness & Exercise': '🏃', Exercise: '🏃',
  Meditation: '🧘', Writing: '✍️',
  'Learning Languages': '🌎', 'Creative Skills': '🎨',
  'Music Practice': '🎵', 'Career Development': '💼',
  Custom: '🎯',
};

export default function SavedHabits({ habits, onSelect, onDelete }) {
  if (!habits || habits.length === 0) {
    return (
      <div className="text-center py-8">
        <FiBookmark size={20} className="mx-auto mb-2 text-slate-300 dark:text-slate-600" />
        <p className="text-xs text-slate-400 font-medium">No saved habits yet.</p>
        <p className="text-xs text-slate-500 mt-1">Generate a forecast to save it here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-label mb-3">Saved Habits</div>
      <div className="space-y-2 max-h-[300px] overflow-y-auto">
        {habits.map((h) => (
          <div
            key={h.id}
            className="flex items-center justify-between p-3 rounded-xl
                       bg-slate-50 dark:bg-slate-800/40
                       border border-slate-200/60 dark:border-slate-800/60
                       hover:bg-slate-100 dark:hover:bg-slate-800
                       hover:border-slate-300/80 dark:hover:border-slate-700/80
                       cursor-pointer transition-all duration-200"
            onClick={() => onSelect(h)}
          >
            <div className="min-w-0 flex-1 flex items-center gap-2.5">
              <span className="text-base shrink-0">{categoryIcons[h.category] || '📌'}</span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{h.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <FiClock size={10} />
                  {h.minutes} min/day · {h.category}
                </p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); onDelete(h.id); }}
              className="d-btn-danger p-1.5"><FiTrash2 size={12} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}