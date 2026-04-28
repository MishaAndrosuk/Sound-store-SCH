import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import type { Word } from '../types';
import { useGame } from '../context/GameContext';

interface Props {
  word: Word;
}

export default function WordCard({ word }: Props) {
  const { state, handleWordClick } = useGame();
  const [animClass, setAnimClass] = useState('');
  const [showCoin, setShowCoin] = useState(false);
  const isDisabled = state.disabledWords.includes(word.id);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerAnim = (cls: string) => {
    setAnimClass(cls);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAnimClass(''), 600);
  };

  const handleClick = () => {
    if (isDisabled) return;

    if (!state.selectedCharacter) {
      toast('Спочатку обери персонажа 😊', {
        style: { background: 'linear-gradient(135deg, #1565C0, #42A5F5)', color: 'white', fontWeight: 700, borderRadius: 16, fontSize: '1rem' },
        duration: 2000,
      });
      return;
    }

    handleWordClick(
      word,
      () => {
        triggerAnim('anim-glow');
        setShowCoin(true);
        setTimeout(() => setShowCoin(false), 900);
        toast('Молодець! Правильно 🎉', {
          style: { background: 'linear-gradient(135deg, #4CAF50, #81C784)', color: 'white', fontWeight: 700, borderRadius: 16, fontSize: '1rem' },
          duration: 2000,
        });
      },
      () => {
        triggerAnim('anim-shake');
        toast('Спробуй ще раз 💡', {
          style: { background: 'linear-gradient(135deg, #F44336, #E57373)', color: 'white', fontWeight: 700, borderRadius: 16, fontSize: '1rem' },
          duration: 2000,
        });
      },
    );
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {showCoin && (
        <div
          className="anim-coin"
          style={{
            position: 'absolute',
            top: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 28,
            zIndex: 20,
            pointerEvents: 'none',
          }}
        >
          🪙
        </div>
      )}
      <button
        onClick={handleClick}
        disabled={isDisabled}
        className={animClass}
        style={{
          background: isDisabled
            ? 'linear-gradient(135deg, #E0E0E0, #BDBDBD)'
            : 'linear-gradient(135deg, #FFFFFF, #E3F2FD)',
          border: isDisabled ? '2px solid #BDBDBD' : '2px solid #90CAF9',
          borderRadius: 24,
          padding: '22px 14px',
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          width: 162,
          opacity: isDisabled ? 0.55 : 1,
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
          boxShadow: isDisabled ? 'none' : '0 4px 12px rgba(21,101,192,0.15)',
          ...(isDisabled ? {} : {
            WebkitTapHighlightColor: 'transparent',
          }),
        }}
        onMouseEnter={e => {
          if (!isDisabled) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.07)';
        }}
        onMouseLeave={e => {
          if (!isDisabled) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
        }}
      >
        <span style={{
          fontSize: [...word.image].length > 1 ? 30 : 58,
          lineHeight: 1,
          letterSpacing: [...word.image].length > 1 ? '-2px' : 'normal',
          filter: isDisabled ? 'grayscale(1)' : 'none',
          height: 62,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {word.image}
        </span>
        <span style={{
          fontWeight: 700,
          fontSize: 17,
          color: isDisabled ? '#9E9E9E' : '#0D47A1',
          textAlign: 'center',
          lineHeight: 1.2,
        }}>
          {word.text}
        </span>
      </button>
    </div>
  );
}
