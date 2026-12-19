<div align="center">

<img src="public/queen.svg" width="72" alt="Collect the Queens logo" />

# Collect the Queens

**A one-player card game on a felt table: find the four queens hidden in a shuffled deck.**

[![Play the demo](https://img.shields.io/badge/Play-the%20demo-d4af6a?style=for-the-badge&labelColor=0c2d27)](https://collect-queens.netlify.app/)
&nbsp;
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white&labelColor=0c2d27)
![Vite](https://img.shields.io/badge/Vite-4-a78bfa?style=for-the-badge&logo=vite&logoColor=white&labelColor=0c2d27)

♠ ♥ ♦ ♣

<img src="docs/table.png" alt="The game table: queen slots at the top, the last card drawn in the center and a fan of 52 face-down cards at the bottom" width="860" />

</div>

---

## How to play

Fifty-two cards lie face down in a fan. Four of them are queens.

1. Click any card in the fan to turn it over.
2. Each queen you find goes to her slot at the top: spades, hearts, diamonds and clubs.
3. The game ends when all four queens are found. Your drawn cards are then sorted by suit and value.

> [!IMPORTANT]
> You can draw **one card per second**. The gold bar under the last card shows when the next draw is ready.

Try to find all four in as few draws, and as little time, as you can.

## Features

| | |
|---|---|
| **Fanned deck** | 52 card backs laid out in an arc. Cards lift on hover and the fan closes up as you draw. |
| **3D card flip** | Every draw turns over in the center of the table, and queens light up in gold. |
| **Queen slots** | One slot per suit. A queen slides into her slot the moment you find her. |
| **Draw cooldown** | A gold bar counts down the one-second limit between draws. |
| **Live stats** | Draws, elapsed time and cards left in the deck. |
| **Sorted hand** | When you win, your drawn cards appear grouped by suit and sorted by value. |
| **Keyboard and mobile** | Play with Tab and Enter, on a phone, or with reduced motion turned on. |

<div align="center">
<img src="docs/win.png" alt="Win screen showing the drawn cards sorted into four rows by suit, with the queens highlighted" width="620" />
&nbsp;&nbsp;
<img src="docs/mobile.png" alt="The game on a phone screen" width="200" />
</div>

## Getting started

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/adrian947/collect-queens-game.git
cd collect-queens-game
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## How it's built

```js
const CollectTheQueens = {
  code: ['JavaScript', 'HTML', 'CSS'],
  tools: ['React', 'Vite'],
  cards: 'Deck of Cards API',
};
```

- Each new game requests a freshly shuffled deck from the [Deck of Cards API](https://deckofcardsapi.com/). All 52 card images load before play starts, so cards don't flicker when they turn over.
- The fan, the card backs and the flip animation are plain CSS. There is no UI library.

```
src/
├── App.jsx               Game state: draws, cooldown, timer, win
├── App.css               Table, cards, fan and dialogs
├── components/
│   ├── Card.jsx          Card back, card face and the flip
│   ├── Fan.jsx           The fanned deck
│   ├── QueenRail.jsx     The four queen slots
│   ├── RulesDialog.jsx
│   ├── WinDialog.jsx     The sorted hand at the end
│   └── Dialog.jsx        Shared modal built on <dialog>
├── hooks/useDeck.js      Fetches and preloads the deck
└── helpers/
    ├── cards.js          Suits, labels, time formatting
    └── compareCards.js   Sort by suit, then by value
```

---

<div align="center">

Made by **Adrian Adducchio**. See more work in my [portfolio](https://adrian-adducchio.netlify.app/).

</div>
