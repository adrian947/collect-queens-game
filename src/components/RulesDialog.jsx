import Dialog from './Dialog';

export default function RulesDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} labelledBy='rules-title' className='dialog--rules'>
      <h2 id='rules-title'>How to play</h2>
      <p className='rules__lead'>
        Fifty-two cards lie face down. Somewhere among them are four queens.
      </p>
      <ol className='rules__list'>
        <li>Pick any card from the fan to turn it over.</li>
        <li>
          Every queen you turn takes her seat on the rail: spades, hearts, diamonds and clubs.
        </li>
        <li>
          The game ends when all four are seated. Your drawn cards are then sorted by suit and
          value so you can see the whole hand.
        </li>
      </ol>
      <p className='rules__limit'>
        You can draw one card per second. The gold bar under the last card shows when the next
        draw is ready.
      </p>
      <footer className='dialog__actions'>
        <button type='button' className='btn btn--brass' onClick={onClose} autoFocus>
          Got it
        </button>
      </footer>
    </Dialog>
  );
}
