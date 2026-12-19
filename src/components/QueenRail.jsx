import { SUITS } from '../helpers/cards';
import { CardFace } from './Card';

export default function QueenRail({ queens }) {
  return (
    <ul className='rail' aria-label={`Queens found: ${queens.length} of 4`}>
      {SUITS.map((suit) => {
        const queen = queens.find((q) => q.code === `Q${suit.code}`);
        return (
          <li
            key={suit.code}
            className={`throne ${queen ? 'throne--taken' : ''} ${
              suit.red ? 'throne--red' : ''
            }`}
          >
            {queen ? (
              <CardFace card={queen} className='throne__card' />
            ) : (
              <span className='throne__empty' aria-label={`Queen of ${suit.name} missing`}>
                <span className='throne__glyph'>{suit.glyph}</span>
                <span className='throne__q'>Q</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
