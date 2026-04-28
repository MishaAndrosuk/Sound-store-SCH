import { useState } from 'react';
import { GameProvider } from './context/GameContext';
import HomePage from './pages/HomePage';
import GamePage from './pages/GamePage';
import { words } from './data/words';

type Page = 'home' | 'game';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [key, setKey] = useState(0);

  const goToGame = () => setPage('game');

  const goHome = () => {
    setKey(k => k + 1);
    setPage('home');
  };

  return (
    <GameProvider key={key} totalWords={words.length}>
      {page === 'home' ? (
        <HomePage onStart={goToGame} />
      ) : (
        <GamePage onHome={goHome} />
      )}
    </GameProvider>
  );
}
