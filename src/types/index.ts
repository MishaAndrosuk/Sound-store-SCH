export type Sound = 'S' | 'Sh';
export type Position = 'start' | 'middle' | 'end';
export type Character = 'sonya' | 'shura' | null;

export interface Word {
  id: string;
  text: string;
  sound: Sound;
  position: Position;
  image: string;
}

export interface GameState {
  selectedCharacter: Character;
  correctCount: number;
  errorCount: number;
  coins: { sonya: number; shura: number };
  selectedWords: { sonya: Word[]; shura: Word[] };
  disabledWords: string[];
  isFinished: boolean;
}

export type GameAction =
  | { type: 'SELECT_CHARACTER'; character: Character }
  | { type: 'CORRECT_WORD'; word: Word; character: 'sonya' | 'shura' }
  | { type: 'WRONG_WORD' }
  | { type: 'RESET' };
