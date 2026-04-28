import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from '../components/Header';
import SoundSection from '../components/SoundSection';
import Cart from '../components/Cart';
import { useGame } from '../context/GameContext';
import { words } from '../data/words';
import type { Character } from '../types';

interface Props {
  onHome: () => void;
}

const CHARACTER_CONFIG: Record<Exclude<Character, null>, {
  emoji: string; name: string; badgeColor: string; badgeTextColor: string;
  activeBg: string; activeBorder: string; inactiveBg: string;
}> = {
  sonya: {
    emoji: '👧', name: 'Соня',
    badgeColor: '#FDD835', badgeTextColor: '#5D4037',
    activeBg: 'linear-gradient(135deg, #FFF9C4, #FFF176)',
    activeBorder: '#FDD835',
    inactiveBg: 'linear-gradient(135deg, #FAFAFA, #F5F5F5)',
  },
  shura: {
    emoji: '👦', name: 'Шура',
    badgeColor: '#42A5F5', badgeTextColor: '#0D47A1',
    activeBg: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
    activeBorder: '#42A5F5',
    inactiveBg: 'linear-gradient(135deg, #FAFAFA, #F5F5F5)',
  },
};

const startWords = words.filter(w => w.position === 'start');
const middleWords = words.filter(w => w.position === 'middle');
const endWords = words.filter(w => w.position === 'end');

export default function GamePage({ onHome }: Props) {
  const { state } = useGame();
  const canCheckout = state.coins.sonya >= 5 && state.coins.shura >= 5;
  const [showVictory, setShowVictory] = useState(false);

  const handleCheckout = () => setShowVictory(true);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #E3F2FD 0%, #E0F7FA 50%, #E8F5E9 100%)',
    }}>
      <Toaster
        position="top-center"
        toastOptions={{ duration: 2200 }}
      />

      <Header onCheckout={handleCheckout} />

      <div style={{ display: 'flex', gap: 0, minHeight: 'calc(100vh - 68px)' }}>
        {/* Left panel - Sonya */}
        <SidePanel character="sonya" />

        {/* Main game area */}
        <main style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0, maxWidth: 760, margin: '0 auto' }}>
          <SoundSection position="start" words={startWords} />
          <SoundSection position="middle" words={middleWords} />
          <SoundSection position="end" words={endWords} />
        </main>

        {/* Right panel - Shura */}
        <SidePanel character="shura" />
      </div>

      {/* Victory Modal */}
      {showVictory && canCheckout && (
        <VictoryModal
          sonyaCoins={state.coins.sonya}
          shuraCoins={state.coins.shura}
          correct={state.correctCount}
          errors={state.errorCount}
          onHome={onHome}
        />
      )}
    </div>
  );
}

function SidePanel({ character }: { character: 'sonya' | 'shura' }) {
  const { state, selectCharacter } = useGame();
  const isActive = state.selectedCharacter === character;
  const cfg = CHARACTER_CONFIG[character];

  return (
    <aside style={{
      width: 220,
      flexShrink: 0,
      padding: '16px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      background: isActive
        ? (character === 'sonya' ? 'rgba(255,249,196,0.6)' : 'rgba(227,242,253,0.6)')
        : 'rgba(255,255,255,0.3)',
      borderRight: character === 'sonya' ? '2px solid rgba(0,0,0,0.05)' : 'none',
      borderLeft: character === 'shura' ? '2px solid rgba(0,0,0,0.05)' : 'none',
      transition: 'background 0.3s ease',
    }}>
      <button
        onClick={() => selectCharacter(character)}
        className={isActive ? 'anim-char-glow' : ''}
        style={{
          background: isActive ? cfg.activeBg : cfg.inactiveBg,
          border: `3px solid ${isActive ? cfg.activeBorder : '#E0E0E0'}`,
          borderRadius: 20,
          padding: '12px 8px',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          width: '100%',
          transition: 'all 0.3s ease',
          transform: isActive ? 'scale(1.04)' : 'scale(1)',
          boxShadow: isActive ? `0 6px 20px ${cfg.badgeColor}55` : '0 2px 10px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}
      >
        <span style={{ fontSize: 58 }}>{cfg.emoji}</span>
        <div style={{
          background: cfg.badgeColor,
          color: cfg.badgeTextColor,
          borderRadius: 8,
          padding: '4px 16px',
          fontWeight: 900,
          fontSize: 22,
        }}>
          {character === 'sonya' ? 'С' : 'Ш'}
        </div>
        <div style={{ fontWeight: 800, fontSize: 17, color: '#333' }}>{cfg.name}</div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          background: 'rgba(255,255,255,0.65)',
          borderRadius: 10,
          padding: '5px 12px',
          width: '100%',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}>
          <span style={{ fontSize: 20 }}>🪙</span>
          <span style={{ fontWeight: 800, fontSize: 18, color: character === 'sonya' ? '#F9A825' : '#1565C0' }}>
            {state.coins[character]}
          </span>
        </div>
        {isActive && (
          <div style={{
            background: 'rgba(255,255,255,0.8)',
            borderRadius: 8,
            padding: '2px 8px',
            fontSize: 11,
            color: '#666',
            fontWeight: 600,
          }}>
            ✓ Активний
          </div>
        )}
      </button>

      <Cart
        character={character}
        words={state.selectedWords[character]}
        coins={state.coins[character]}
      />
    </aside>
  );
}

function VictoryModal({ sonyaCoins, shuraCoins, correct, errors, onHome }: {
  sonyaCoins: number; shuraCoins: number; correct: number; errors: number; onHome: () => void;
}) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(21,101,192,0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 24,
    }}>
      <div className="anim-scale-in" style={{
        background: 'linear-gradient(160deg, #E3F2FD 0%, #fff 60%)',
        borderRadius: 32,
        padding: '32px 28px',
        maxWidth: 500,
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
      }}>

        {/* Кнопка вгорі */}
        <div style={{ marginBottom: 24 }}>
          <button
            onClick={onHome}
            className="anim-bounce"
            style={{
              background: 'linear-gradient(135deg, #FDD835, #FFEE58)',
              color: '#5D4037',
              border: '3px solid #F9A825',
              borderRadius: 18,
              padding: '14px 40px',
              fontSize: 18,
              fontWeight: 900,
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(253,216,53,0.5)',
            }}
          >
            🏠 На головну
          </button>
        </div>

        {/* Персонажі з монетами */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 24 }}>
          <CharacterResult name="Соня" emoji="👧" coins={sonyaCoins} badgeColor="#FDD835" badgeText="#5D4037" gradient="linear-gradient(135deg, #FFF9C4, #FFF176)" border="#FDD835" coinColor="#F9A825" />
          <CharacterResult name="Шура" emoji="👦" coins={shuraCoins} badgeColor="#42A5F5" badgeText="#0D47A1" gradient="linear-gradient(135deg, #E3F2FD, #BBDEFB)" border="#42A5F5" coinColor="#1565C0" />
        </div>

        {/* Заголовок внизу */}
        <div style={{ borderTop: '2px solid #BBDEFB', paddingTop: 20 }}>
          <div style={{ fontSize: 48, marginBottom: 6 }}>🏆</div>
          <h2 style={{
            background: 'linear-gradient(135deg, #1565C0, #00BCD4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 900,
            fontSize: 26,
            marginBottom: 6,
          }}>
            Молодець! Ти виграв!
          </h2>
          <p style={{ color: '#1565C0', fontWeight: 600, fontSize: 14, marginBottom: 16 }}>
            Усі слова зібрано у магазині 🎉
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <StatCard label="✅ Правильно" value={correct} color="#4CAF50" />
            <StatCard label="❌ Помилки" value={errors} color="#F44336" />
          </div>
        </div>

      </div>
    </div>
  );
}

function CharacterResult({ name, emoji, coins, badgeColor, badgeText, gradient, border, coinColor }: {
  name: string; emoji: string; coins: number;
  badgeColor: string; badgeText: string; gradient: string; border: string; coinColor: string;
}) {
  return (
    <div style={{
      background: gradient,
      border: `2px solid ${border}`,
      borderRadius: 20,
      padding: '18px 20px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      boxShadow: `0 4px 16px ${border}44`,
    }}>
      <span style={{ fontSize: 52 }}>{emoji}</span>
      <div style={{
        background: badgeColor,
        color: badgeText,
        borderRadius: 10,
        padding: '3px 14px',
        fontWeight: 900,
        fontSize: 15,
      }}>{name}</div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        background: 'rgba(255,255,255,0.7)',
        borderRadius: 12,
        padding: '6px 14px',
        marginTop: 4,
      }}>
        <span style={{ fontSize: 22 }}>🪙</span>
        <span style={{ fontWeight: 900, fontSize: 24, color: coinColor }}>{coins}</span>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{
      background: `${color}18`,
      border: `2px solid ${color}55`,
      borderRadius: 14,
      padding: '12px 18px',
      minWidth: 90,
    }}>
      <div style={{ fontSize: 22, fontWeight: 900, color }}>{value}</div>
      <div style={{ fontSize: 11, color: '#666', fontWeight: 600, marginTop: 2 }}>{label}</div>
    </div>
  );
}
