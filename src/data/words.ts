import type { Word } from '../types';

export const words: Word[] = [
  // Звук С — початок слова
  { id: 's-start-1', text: 'Сонце', sound: 'S', position: 'start', image: '☀️' },
  { id: 's-start-2', text: 'Сова', sound: 'S', position: 'start', image: '🦉' },
  { id: 's-start-3', text: 'Сани', sound: 'S', position: 'start', image: '🛷' },
  { id: 's-start-4', text: 'Сад', sound: 'S', position: 'start', image: '🌸🌺🌼' },

  // Звук С — середина слова
  { id: 's-middle-1', text: 'Оса', sound: 'S', position: 'middle', image: '🐝' },
  { id: 's-middle-2', text: 'Маска', sound: 'S', position: 'middle', image: '🎭' },
  { id: 's-middle-3', text: 'Лисиця', sound: 'S', position: 'middle', image: '🦊' },
  { id: 's-middle-4', text: 'Місяць', sound: 'S', position: 'middle', image: '🌙' },

  // Звук С — кінець слова
  { id: 's-end-1', text: 'Ліс', sound: 'S', position: 'end', image: '🌲🌳🌲' },
  { id: 's-end-2', text: 'Пес', sound: 'S', position: 'end', image: '🐕' },
  { id: 's-end-3', text: 'Ніс', sound: 'S', position: 'end', image: '👃' },
  { id: 's-end-4', text: 'Автобус', sound: 'S', position: 'end', image: '🚌' },

  // Звук Ш — початок слова
  { id: 'sh-start-1', text: 'Шапка', sound: 'Sh', position: 'start', image: '🎩' },
  { id: 'sh-start-2', text: 'Шоколад', sound: 'Sh', position: 'start', image: '🍫' },
  { id: 'sh-start-3', text: 'Шарф', sound: 'Sh', position: 'start', image: '🧣' },
  { id: 'sh-start-4', text: 'Шуба', sound: 'Sh', position: 'start', image: '🧥' },

  // Звук Ш — середина слова
  { id: 'sh-middle-1', text: 'Мишка', sound: 'Sh', position: 'middle', image: '🐭' },
  { id: 'sh-middle-2', text: 'Машина', sound: 'Sh', position: 'middle', image: '🚗' },
  { id: 'sh-middle-3', text: 'Кішка', sound: 'Sh', position: 'middle', image: '🐱' },
  { id: 'sh-middle-4', text: 'Подушка', sound: 'Sh', position: 'middle', image: '😴' },

  // Звук Ш — кінець слова
  { id: 'sh-end-1', text: 'Душ', sound: 'Sh', position: 'end', image: '🚿' },
  { id: 'sh-end-2', text: 'Шалаш', sound: 'Sh', position: 'end', image: '⛺' },
  { id: 'sh-end-3', text: 'Лаваш', sound: 'Sh', position: 'end', image: '🫓' },
  { id: 'sh-end-4', text: 'Груша', sound: 'Sh', position: 'end', image: '🍐' },
];

export const COINS_BY_POSITION = {
  start: 1,
  middle: 2,
  end: 3,
};
