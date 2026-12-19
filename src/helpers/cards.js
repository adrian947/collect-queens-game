export const SUITS = [
  { code: 'S', name: 'Spades', glyph: '♠', red: false },
  { code: 'H', name: 'Hearts', glyph: '♥', red: true },
  { code: 'D', name: 'Diamonds', glyph: '♦', red: true },
  { code: 'C', name: 'Clubs', glyph: '♣', red: false },
];

export const isQueen = (card) => card.value === 'QUEEN';

export const suitOf = (card) => card.code.charAt(1);

export function cardLabel(card) {
  const value = card.value.charAt(0) + card.value.slice(1).toLowerCase();
  const suit = card.suit.charAt(0) + card.suit.slice(1).toLowerCase();
  return `${value} of ${suit}`;
}

export function formatTime(ms) {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}
