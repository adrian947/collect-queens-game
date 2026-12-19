import { compareCards } from '../helpers/compareCards';
import { SUITS, formatTime, isQueen, suitOf } from '../helpers/cards';
import { CardFace } from './Card';
import Dialog from './Dialog';

export default function WinDialog({ open, drawn, elapsed, onClose, onPlayAgain }) {
  const sorted = [...drawn].sort(compareCards);
  const draws = drawn.length;
  const luck =
    draws <= 20 ? 'A charmed hand.' : draws <= 38 ? 'Steady play.' : 'They made you work for it.';

  return (
    <Dialog open={open} onClose={onClose} labelledBy='win-title' className='dialog--win'>
      <header className='win__head'>
        <span className='win__crown' aria-hidden='true'>♛</span>
        <h2 id='win-title'>The court is complete</h2>
        <p className='win__summary'>
          All four queens in <strong>{draws} draws</strong> and{' '}
          <strong>{formatTime(elapsed)}</strong>. {luck}
        </p>
      </header>

      <div className='win__suits'>
        {SUITS.map((suit) => {
          const row = sorted.filter((c) => suitOf(c) === suit.code);
          return (
            <div key={suit.code} className='win__row'>
              <span
                className={`win__glyph ${suit.red ? 'is-red' : ''}`}
                title={suit.name}
                aria-label={`${suit.name}, ${row.length} cards`}
              >
                {suit.glyph}
              </span>
              <div className='win__cards'>
                {row.map((card) => (
                  <CardFace
                    key={card.code}
                    card={card}
                    className={`mini ${isQueen(card) ? 'mini--queen' : ''}`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <footer className='dialog__actions'>
        <button type='button' className='btn btn--ghost' onClick={onClose}>
          View table
        </button>
        <button type='button' className='btn btn--brass' onClick={onPlayAgain} autoFocus>
          Deal a new deck
        </button>
      </footer>
    </Dialog>
  );
}
