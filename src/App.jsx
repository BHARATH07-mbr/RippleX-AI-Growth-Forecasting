import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import LoadingScreen from './components/LoadingScreen';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [theme, setTheme] = useLocalStorage('ripplex-theme', 'dark');
  const [savedHabits, setSavedHabits] = useLocalStorage('ripplex-ledger', []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <Home
        theme={theme}
        setTheme={setTheme}
        savedHabits={savedHabits}
        setSavedHabits={setSavedHabits}
      />
    </>
  );
}