import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import useDeck from './hooks/useDeck';
import { formatTime, isQueen, cardLabel } from './helpers/cards';
import Fan from './components/Fan';
import QueenRail from './components/QueenRail';
import RulesDialog from './components/RulesDialog';
import WinDialog from './components/WinDialog';
import { CardBack, CardFace, FlipCard } from './components/Card';

const COOLDOWN_MS = 1000;

export default function App() {
  const { cards, status, shuffle } = useDeck();
  const [drawn, setDrawn] = useState([]);
  const [cooling, setCooling] = useState(false);
  const [startedAt, setStartedAt] = useState(null);
  const [finishedAt, setFinishedAt] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [rulesOpen, setRulesOpen] = useState(false);
  const [winOpen, setWinOpen] = useState(false);
  const timers = useRef([]);

  const queens = useMemo(() => drawn.filter(isQueen), [drawn]);
  const won = queens.length === 4;
  const drawnCodes = useMemo(() => new Set(drawn.map((c) => c.code)), [drawn]);
  const remaining = cards.filter((c) => !drawnCodes.has(c.code));
  const last = drawn[drawn.length - 1];
  const elapsed = startedAt ? (finishedAt ?? now) - startedAt : 0;

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (!startedAt || finishedAt) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [startedAt, finishedAt]);

  const draw = useCallback(
    (card) => {
      if (cooling || won) return;
      const next = [...drawn, card];
      setDrawn(next);
      if (!startedAt) setStartedAt(Date.now());
      if (next.filter(isQueen).length === 4) {
        setFinishedAt(Date.now());
        later(() => setWinOpen(true), 1300);
        return;
      }
      setCooling(true);
      later(() => setCooling(false), COOLDOWN_MS);
    },
    [cooling, won, drawn, startedAt]
  );

  const newGame = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setDrawn([]);
    setCooling(false);
    setStartedAt(null);
    setFinishedAt(null);
    setWinOpen(false);
    shuffle();
  };

  return (
    <div className='table'>
      <header className='topbar'>
        <h1 className='brand'>
          <span className='brand__crown' aria-hidden='true'>♛</span>
          Collect the Queens
        </h1>
        <dl className='stats'>
          <div>
            <dt>Draws</dt>
            <dd>{drawn.length}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{formatTime(elapsed)}</dd>
          </div>
          <div>
            <dt>Left in deck</dt>
            <dd>{status === 'ready' ? remaining.length : '–'}</dd>
          </div>
        </dl>
        <nav className='topbar__actions'>
          <button type='button' className='btn btn--ghost' onClick={() => setRulesOpen(true)}>
            Rules
          </button>
          <button type='button' className='btn btn--brass' onClick={newGame}>
            New game
          </button>
        </nav>
      </header>

      <main className='board'>
        <QueenRail queens={queens} />

        {status === 'loading' && (
          <section className='notice' aria-live='polite'>
            <div className='shuffle' aria-hidden='true'>
              <CardBack />
              <CardBack />
              <CardBack />
            </div>
            <p>Shuffling a fresh deck…</p>
          </section>
        )}

        {status === 'error' && (
          <section className='notice' role='alert'>
            <p className='notice__title'>The deck didn’t arrive.</p>
            <p>The card service at deckofcardsapi.com did not respond. Check your connection and deal again.</p>
            <button type='button' className='btn btn--brass' onClick={newGame}>
              Deal again
            </button>
          </section>
        )}

        {status === 'ready' && (
          <>
            <section className='center'>
              <div className='spotlight' aria-live='polite'>
                {last ? (
                  <>
                    <div className={`spotlight__card ${isQueen(last) ? 'is-queen' : ''}`}>
                      <FlipCard key={last.code} card={last} />
                    </div>
                    <p className='spotlight__caption'>
                      {won
                        ? 'The last queen. The court is complete.'
                        : isQueen(last)
                        ? `${cardLabel(last)}. ${4 - queens.length} to go.`
                        : cardLabel(last)}
                    </p>
                  </>
                ) : (
                  <>
                    <div className='spotlight__slot'>
                      <span>♛</span>
                    </div>
                    <p className='spotlight__caption'>Pick any card from the fan.</p>
                  </>
                )}
                <div className='cooldown' aria-hidden='true'>
                  {cooling && <span key={drawn.length} className='cooldown__bar' />}
                </div>
              </div>

              {drawn.length > 0 && (
                <div className='history' aria-label='Cards drawn so far'>
                  {drawn.map((card) => (
                    <CardFace
                      key={card.code}
                      card={card}
                      className={`history__card ${isQueen(card) ? 'is-queen' : ''}`}
                    />
                  ))}
                </div>
              )}

              {won && !winOpen && (
                <button type='button' className='btn btn--brass' onClick={() => setWinOpen(true)}>
                  See your sorted hand
                </button>
              )}
            </section>

            <Fan cards={remaining} disabled={cooling || won} onDraw={draw} />
          </>
        )}
      </main>

      <RulesDialog open={rulesOpen} onClose={() => setRulesOpen(false)} />
      <WinDialog
        open={winOpen}
        drawn={drawn}
        elapsed={elapsed}
        onClose={() => setWinOpen(false)}
        onPlayAgain={newGame}
      />
    </div>
  );
}
