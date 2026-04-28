import type { Word } from '../types';

interface Props {
  character: 'sonya' | 'shura';
  words: Word[];
  coins: number;
}

const CONFIG = {
  sonya: { bg: 'linear-gradient(135deg, #FFF9C4, #FFF176)', border: '#FDD835' },
  shura: { bg: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)', border: '#42A5F5' },
};

export default function Cart({ character, words }: Props) {
  const cfg = CONFIG[character];

  return (
    <div style={{
      background: cfg.bg,
      border: `2px solid ${cfg.border}`,
      borderRadius: 18,
      padding: '10px',
      width: '100%',
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 8,
        paddingBottom: 6,
        borderBottom: `1px solid ${cfg.border}55`,
      }}>
        <span style={{ fontSize: 16 }}>🛒</span>
        <span style={{ fontWeight: 700, fontSize: 12, color: '#555' }}>Кошик</span>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.6)',
        borderRadius: 12,
        padding: '6px 8px',
        minHeight: 40,
        maxHeight: 200,
        overflowY: 'auto',
      }}>
        {words.length === 0 ? (
          <div style={{ color: '#9E9E9E', fontSize: 12, textAlign: 'center', padding: '6px 0' }}>
            порожній
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {words.map(w => (
              <div
                key={w.id}
                className="anim-pop-in"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'rgba(255,255,255,0.8)',
                  borderRadius: 8,
                  padding: '3px 7px',
                }}
              >
                <span style={{ fontSize: 16 }}>{w.image}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#333' }}>{w.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
