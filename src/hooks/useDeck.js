import { useCallback, useEffect, useRef, useState } from 'react';

const DECK_URL = 'https://deckofcardsapi.com/api/deck/new/draw/?count=52';

function preload(cards) {
  return Promise.all(
    cards.map(
      (card) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = img.onerror = resolve;
          img.src = card.images.png;
        })
    )
  );
}

export default function useDeck() {
  const [cards, setCards] = useState([]);
  const [status, setStatus] = useState('loading');
  const requestId = useRef(0);

  const shuffle = useCallback(async () => {
    const id = ++requestId.current;
    setStatus('loading');
    try {
      const response = await fetch(DECK_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = await response.json();
      if (!json.success || !json.cards?.length) throw new Error('Empty deck');
      // Keep the shuffle animation on screen briefly so the transition reads.
      await Promise.all([
        preload(json.cards),
        new Promise((r) => setTimeout(r, 700)),
      ]);
      if (id !== requestId.current) return;
      setCards(json.cards);
      setStatus('ready');
    } catch {
      if (id !== requestId.current) return;
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    shuffle();
  }, [shuffle]);

  return { cards, status, shuffle };
}
