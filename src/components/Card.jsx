import { cardLabel } from '../helpers/cards';

export function CardBack({ className = '' }) {
  return (
    <div className={`card-back ${className}`} aria-hidden='true'>
      <span className='card-back__crown'>♛</span>
    </div>
  );
}

export function CardFace({ card, className = '' }) {
  return (
    <img
      className={`card-face ${className}`}
      src={card.images.png}
      alt={cardLabel(card)}
      draggable='false'
    />
  );
}

/** Card that turns from back to face once, when it mounts. */
export function FlipCard({ card }) {
  return (
    <div className='flip'>
      <div className='flip__inner'>
        <CardBack className='flip__back' />
        <CardFace card={card} className='flip__front' />
      </div>
    </div>
  );
}
