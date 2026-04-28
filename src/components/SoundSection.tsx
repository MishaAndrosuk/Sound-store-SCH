import { useState } from 'react';
import type { Position, Word } from '../types';
import WordCard from './WordCard';

interface Props {
  position: Position;
  words: Word[];
}

const SECTION_CONFIG: Record<Position, { label: string; icon: string; color: string; gradient: string }> = {
  start: {
    label: 'Звук на початку слова',
    icon: '1️⃣',
    color: '#1565C0',
    gradient: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
  },
  middle: {
    label: 'Звук в середині слова',
    icon: '2️⃣',
    color: '#00838F',
    gradient: 'linear-gradient(135deg, #E0F7FA, #B2EBF2)',
  },
  end: {
    label: 'Звук в кінці слова',
    icon: '3️⃣',
    color: '#2E7D32',
    gradient: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
  },
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function SoundSection({ position, words }: Props) {
  const cfg = SECTION_CONFIG[position];
  const [shuffledWords] = useState<Word[]>(() => shuffle(words));

  return (
    <div
      style={{
        background: cfg.gradient,
        borderRadius: 24,
        padding: '20px 24px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        border: `2px solid ${cfg.color}33`,
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 16,
      }}>
        <span style={{ fontSize: 24 }}>{cfg.icon}</span>
        <h3 style={{
          color: cfg.color,
          fontWeight: 800,
          fontSize: 18,
          margin: 0,
        }}>{cfg.label}</h3>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 162px)',
        rowGap: 6,
        columnGap: 6,
        justifyContent: 'center',
      }}>
        {shuffledWords.map(word => (
          <WordCard key={word.id} word={word} />
        ))}
      </div>
    </div>
  );
}
