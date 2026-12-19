import { CardBack } from './Card';

export default function Fan({ cards, disabled, onDraw }) {
  const n = cards.length;

  return (
    <div
      className={`fan ${disabled ? 'fan--waiting' : ''}`}
      style={{ '--n': n }}
      role='group'
      aria-label={`Deck, ${n} cards face down`}
    >
      {cards.map((card, i) => (
        <button
          key={card.code}
          type='button'
          className='fan__card'
          style={{ '--t': n > 1 ? i / (n - 1) : 0.5, zIndex: i }}
          disabled={disabled}
          onClick={() => onDraw(card)}
          aria-label={`Draw card ${i + 1} of ${n}`}
        >
          <CardBack />
        </button>
      ))}
    </div>
  );
}
