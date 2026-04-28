import toast from 'react-hot-toast';
import { useGame } from '../context/GameContext';

interface Props {
  onCheckout: () => void;
}

export default function Header({ onCheckout }: Props) {
  const { state, totalWords } = useGame();
  const canCheckout = state.coins.sonya >= 5 && state.coins.shura >= 5;

  const handleCheckout = () => {
    if (!canCheckout) return;
    onCheckout();
  };

  return (
    <header style={{
      background: 'linear-gradient(135deg, #1565C0, #42A5F5)',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 20px rgba(21,101,192,0.4)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      gap: 12,
      flexWrap: 'wrap',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 28 }}>🏪</span>
        <span style={{ color: 'white', fontWeight: 900, fontSize: 20, letterSpacing: 0.5 }}>
          Магазин Звуків
        </span>
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 12,
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <span style={{ fontSize: 18 }}>🟢</span>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>
            Правильно: {state.correctCount}
          </span>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 12,
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <span style={{ fontSize: 18 }}>🔴</span>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>
            Помилки: {state.errorCount}
          </span>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 12,
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <span style={{ fontSize: 16 }}>📦</span>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>
            {state.disabledWords.length}/{totalWords}
          </span>
        </div>
      </div>

      <button
        onClick={canCheckout ? handleCheckout : () => toast('Кожен гравець має зібрати мінімум 5 монет! 🪙', {
          style: { background: 'linear-gradient(135deg, #FF9800, #FFB74D)', color: 'white', fontWeight: 700, borderRadius: 16 },
          duration: 2000,
        })}
        className={canCheckout ? 'anim-pulse' : ''}
        style={{
          background: canCheckout
            ? 'linear-gradient(135deg, #FDD835, #FFEE58)'
            : 'rgba(255,255,255,0.2)',
          color: canCheckout ? '#5D4037' : 'rgba(255,255,255,0.5)',
          border: canCheckout ? '2px solid #F9A825' : '2px solid rgba(255,255,255,0.3)',
          borderRadius: 16,
          padding: '10px 20px',
          fontWeight: 800,
          fontSize: 15,
          cursor: canCheckout ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s ease',
          boxShadow: canCheckout ? '0 4px 16px rgba(253,216,53,0.5)' : 'none',
          whiteSpace: 'nowrap',
        }}
      >
        🛒 На касу!
      </button>
    </header>
  );
}
