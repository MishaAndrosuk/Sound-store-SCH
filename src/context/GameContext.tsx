import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { GameState, GameAction, Character, Word } from '../types';
import { COINS_BY_POSITION } from '../data/words';

const initialState: GameState = {
  selectedCharacter: null,
  correctCount: 0,
  errorCount: 0,
  coins: { sonya: 0, shura: 0 },
  selectedWords: { sonya: [], shura: [] },
  disabledWords: [],
  isFinished: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_CHARACTER':
      return { ...state, selectedCharacter: action.character };

    case 'CORRECT_WORD': {
      const { word, character } = action;
      const coins = COINS_BY_POSITION[word.position];
      return {
        ...state,
        correctCount: state.correctCount + 1,
        coins: { ...state.coins, [character]: state.coins[character] + coins },
        selectedWords: {
          ...state.selectedWords,
          [character]: [...state.selectedWords[character], word],
        },
        disabledWords: [...state.disabledWords, word.id],
      };
    }

    case 'WRONG_WORD':
      return { ...state, errorCount: state.errorCount + 1 };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  selectCharacter: (c: Character) => void;
  handleWordClick: (word: Word, onCorrect: () => void, onWrong: () => void) => void;
  reset: () => void;
  totalWords: number;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children, totalWords }: { children: ReactNode; totalWords: number }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const selectCharacter = (c: Character) => dispatch({ type: 'SELECT_CHARACTER', character: c });

  const handleWordClick = (word: Word, onCorrect: () => void, onWrong: () => void) => {
    if (!state.selectedCharacter) return;
    const char = state.selectedCharacter;
    const isCorrect = (char === 'sonya' && word.sound === 'S') || (char === 'shura' && word.sound === 'Sh');
    if (isCorrect) {
      dispatch({ type: 'CORRECT_WORD', word, character: char });
      onCorrect();
    } else {
      dispatch({ type: 'WRONG_WORD' });
      onWrong();
    }
  };

  const reset = () => dispatch({ type: 'RESET' });

  return (
    <GameContext.Provider value={{ state, selectCharacter, handleWordClick, reset, totalWords }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
