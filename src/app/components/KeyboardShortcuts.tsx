import { useEffect } from 'react';

interface KeyboardShortcutsProps {
  setCurrentPage: (page: string) => void;
  setDarkMode: (mode: boolean | ((prev: boolean) => boolean)) => void;
}

export function KeyboardShortcuts({ setCurrentPage, setDarkMode }: KeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Check if Ctrl/Cmd + key
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setCurrentPage('overview');
            break;
          case '2':
            e.preventDefault();
            setCurrentPage('operations');
            break;
          case '3':
            e.preventDefault();
            setCurrentPage('maintenance');
            break;
          case '4':
            e.preventDefault();
            setCurrentPage('utilization');
            break;
          case '5':
            e.preventDefault();
            setCurrentPage('energy');
            break;
          case '6':
            e.preventDefault();
            setCurrentPage('quality');
            break;
          case 'd':
            e.preventDefault();
            setDarkMode(prev => !prev);
            break;
          case 'k':
            e.preventDefault();
            // Focus search bar
            const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
            if (searchInput) searchInput.focus();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [setCurrentPage, setDarkMode]);

  return null;
}
