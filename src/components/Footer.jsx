import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              RippleX
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Small Actions. Massive Futures.
            </p>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            &copy; {currentYear} RippleX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}