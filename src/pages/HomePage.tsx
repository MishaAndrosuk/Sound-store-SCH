import { useGame } from '../context/GameContext';

interface Props {
  onStart: () => void;
}

const HOW_TO_PLAY = [
  { icon: '👤', text: 'Обери покупця — Соню або Шуру' },
  { icon: '👆', text: 'Натискай на правильні слова' },
  { icon: '🪙', text: 'За правильну відповідь — монети' },
  { icon: '💡', text: 'За помилку — спробуй ще раз' },
  { icon: '🛒', text: 'Збери всі слова і натисни "На касу!"' },
];

export default function HomePage({ onStart }: Props) {
  const { state, selectCharacter } = useGame();

  return (
    <div
      className="dot-pattern"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1565C0 0%, #42A5F5 45%, #00BCD4 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      {/* Decorative floating elements */}
      <div style={{ position: 'fixed', top: 60, left: 40, fontSize: 48, opacity: 0.25 }} className="anim-float">🌟</div>
      <div style={{ position: 'fixed', top: 120, right: 60, fontSize: 52, opacity: 0.2 }} className="anim-float-rev">✨</div>
      <div style={{ position: 'fixed', bottom: 80, left: 80, fontSize: 44, opacity: 0.2 }} className="anim-float-rev">🎈</div>
      <div style={{ position: 'fixed', bottom: 60, right: 40, fontSize: 50, opacity: 0.25 }} className="anim-float">🎉</div>
      <div style={{ position: 'fixed', top: '40%', left: 20, fontSize: 36, opacity: 0.2 }} className="anim-float">🪙</div>
      <div style={{ position: 'fixed', top: '30%', right: 30, fontSize: 38, opacity: 0.18 }} className="anim-float-rev">🎊</div>

      <div
        className="anim-fade-in-up"
        style={{
          background: 'rgba(255,255,255,0.97)',
          borderRadius: 32,
          padding: '40px 36px',
          maxWidth: 680,
          width: '100%',
          boxShadow: '0 24px 60px rgba(21,101,192,0.35), 0 8px 24px rgba(0,0,0,0.15)',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>🏪</div>
          <h1 style={{
            background: 'linear-gradient(135deg, #1565C0, #00BCD4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 900,
            fontSize: 38,
            margin: 0,
            lineHeight: 1.1,
          }}>
            Магазин Звуків
          </h1>
          <p style={{
            color: '#1565C0',
            fontWeight: 600,
            fontSize: 16,
            marginTop: 8,
            opacity: 0.8,
          }}>
            Диференціація звуків С та Ш
          </p>
        </div>

        {/* Characters */}
        <div style={{
          display: 'flex',
          gap: 20,
          justifyContent: 'center',
          marginBottom: 28,
          flexWrap: 'wrap',
        }}>
          <CharacterSelectCard
            character="sonya"
            isActive={state.selectedCharacter === 'sonya'}
            onClick={() => selectCharacter('sonya')}
          />
          <CharacterSelectCard
            character="shura"
            isActive={state.selectedCharacter === 'shura'}
            onClick={() => selectCharacter('shura')}
          />
        </div>

        {/* How to play */}
        <div style={{
          background: 'linear-gradient(135deg, #E3F2FD, #E0F7FA)',
          borderRadius: 20,
          padding: '20px 24px',
          marginBottom: 28,
        }}>
          <h2 style={{
            color: '#1565C0',
            fontWeight: 800,
            fontSize: 18,
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            📜 Як грати?
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {HOW_TO_PLAY.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  background: 'linear-gradient(135deg, #1565C0, #00BCD4)',
                  borderRadius: '50%',
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(21,101,192,0.4)',
                }}>
                  {item.icon}
                </div>
                <span style={{ color: '#0D47A1', fontWeight: 600, fontSize: 15 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Coins info */}
        <div style={{
          display: 'flex',
          gap: 12,
          justifyContent: 'center',
          marginBottom: 28,
          flexWrap: 'wrap',
        }}>
          {[
            { pos: 'Початок', coins: 1, color: '#FDD835' },
            { pos: 'Середина', coins: 2, color: '#FF9800' },
            { pos: 'Кінець', coins: 3, color: '#F44336' },
          ].map(item => (
            <div key={item.pos} style={{
              background: 'linear-gradient(135deg, #FFF9C4, #FFF3E0)',
              border: `2px solid ${item.color}`,
              borderRadius: 14,
              padding: '10px 16px',
              textAlign: 'center',
              minWidth: 100,
            }}>
              <div style={{ fontSize: 22 }}>{'🪙'.repeat(item.coins)}</div>
              <div style={{ fontSize: 12, color: '#795548', fontWeight: 700, marginTop: 4 }}>{item.pos}</div>
            </div>
          ))}
        </div>

        {/* Start button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onStart}
            className="anim-bounce"
            style={{
              background: 'linear-gradient(135deg, #FDD835, #FFEE58)',
              color: '#5D4037',
              border: '3px solid #F9A825',
              borderRadius: 22,
              padding: '18px 56px',
              fontSize: 22,
              fontWeight: 900,
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(253,216,53,0.5), 0 4px 10px rgba(0,0,0,0.1)',
              letterSpacing: 1,
            }}
          >
            🎮 ПОЧАТИ ГРУ
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── inline sub-component ── */
function CharacterSelectCard({
  character,
  isActive,
  onClick,
}: {
  character: 'sonya' | 'shura';
  isActive: boolean;
  onClick: () => void;
}) {
  const isSonya = character === 'sonya';
  const badgeColor = isSonya ? '#FDD835' : '#42A5F5';
  const badgeTextColor = isSonya ? '#5D4037' : '#0D47A1';
  const activeBg = isSonya ? 'linear-gradient(135deg, #FFF9C4, #FFF176)' : 'linear-gradient(135deg, #E3F2FD, #BBDEFB)';
  const activeBorder = isSonya ? '#FDD835' : '#42A5F5';
  const glowColor = isSonya ? 'rgba(253,216,53,0.5)' : 'rgba(66,165,245,0.5)';

  return (
    <button
      onClick={onClick}
      className={isActive ? 'anim-char-glow' : ''}
      style={{
        background: isActive ? activeBg : 'linear-gradient(135deg, #FAFAFA, #F5F5F5)',
        border: `3px solid ${isActive ? activeBorder : '#E0E0E0'}`,
        borderRadius: 24,
        padding: '22px 20px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        minWidth: 160,
        transform: isActive ? 'scale(1.06)' : 'scale(1)',
        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        boxShadow: isActive ? `0 8px 28px ${glowColor}` : '0 4px 14px rgba(0,0,0,0.06)',
        position: 'relative',
      }}
    >
      {isActive && (
        <div style={{
          position: 'absolute',
          top: -12,
          right: -12,
          background: badgeColor,
          borderRadius: '50%',
          width: 30,
          height: 30,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        }}>✓</div>
      )}
      <span style={{ fontSize: 60, filter: isActive ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' : 'none' }}>
        {isSonya ? '👧' : '👦'}
      </span>
      <div style={{
        background: badgeColor,
        color: badgeTextColor,
        borderRadius: 10,
        padding: '5px 16px',
        fontWeight: 900,
        fontSize: 24,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        letterSpacing: 2,
      }}>
        {isSonya ? 'С' : 'Ш'}
      </div>
      <div style={{ fontWeight: 800, fontSize: 18, color: '#333' }}>{isSonya ? 'Соня' : 'Шура'}</div>
      <div style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 1.4, maxWidth: 130 }}>
        {isSonya ? 'Купує товари зі звуком С' : 'Купує товари зі звуком Ш'}
      </div>
    </button>
  );
}
