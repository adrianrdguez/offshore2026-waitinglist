import { LandingAnimations } from './landing-animations';
import { WaitlistForm } from './waitlist-form';

const HEADLINE_LINE_1 = ['The', 'forecast', 'is', 'solved.'];
const HEADLINE_LINE_2 = ['The', 'lineup', 'isn’t.'];

const PILLARS = [
  {
    index: '01',
    title: 'Level-matched everything',
    body:
      'Recommendations tuned to your level, your board, your stance. No more "great for all" — only what fits you.',
  },
  {
    index: '02',
    title: 'Sessions in surfer context',
    body:
      'Every paddle-out shows level, board, and stance badges. You read a session the way you read a lineup.',
  },
  {
    index: '03',
    title: 'After the surf',
    body:
      'The café for the post-session coffee, the lunch spot, the gear shop. Mapped to every spot, not an afterthought.',
  },
  {
    index: '04',
    title: 'Surfer gravity',
    body:
      'See who you follow surfed this spot this week. Real social signal — not algorithmic conditions.',
  },
];

export function LandingCard() {
  return (
    <div className="landing-card">
      <LandingAnimations />
      <div className="content">
        <header className="top">
          <div className="wordmark" aria-label="Offshore">
            <span className="wordmark-dot" aria-hidden="true" />
            <span className="wordmark-text">Offshore</span>
          </div>
          <div className="eyebrow">
            A SURF APP <span className="eyebrow-dot">·</span> 2026
          </div>
        </header>

        <div className="hairline" aria-hidden="true" />

        <main className="stage">
          <div className="hero">
            <h1 className="headline">
              {HEADLINE_LINE_1.map((word, i) => (
                <span className="headline-word" key={`l1-${i}`}>
                  {word}
                  {i < HEADLINE_LINE_1.length - 1 ? ' ' : ''}
                </span>
              ))}
              <br />
              {HEADLINE_LINE_2.map((word, i) => {
                const isEm = word === 'lineup';
                return (
                  <span
                    className={`headline-word${isEm ? ' headline-em' : ''}`}
                    key={`l2-${i}`}
                  >
                    {word}
                    {i < HEADLINE_LINE_2.length - 1 ? ' ' : ''}
                  </span>
                );
              })}
            </h1>
            <p className="subhead">
              Offshore is the human layer of surfing — your level, your crew,
              your spots, your café after. Built for surfers, not for conditions.
            </p>
          </div>

          <div className="form-plate">
            <div className="form-plate-label">
              <span className="form-plate-index">— 00</span>
              <span className="form-plate-title">Join the waitlist</span>
            </div>
            <WaitlistForm />
          </div>
        </main>

        <section className="pillars" aria-label="What makes Offshore different">
          {PILLARS.map((p) => (
            <article className="pillar" key={p.index}>
              <span className="pillar-index">— {p.index}</span>
              <h2 className="pillar-title">{p.title}</h2>
              <p className="pillar-body">{p.body}</p>
            </article>
          ))}
        </section>

        <footer className="bottom">
          <div className="trust">
            <span className="trust-item">
              <strong>2,847</strong>
              <span className="trust-label">surfers waiting</span>
            </span>
            <span className="trust-rule" aria-hidden="true" />
            <span className="trust-item">
              <strong>38</strong>
              <span className="trust-label">countries</span>
            </span>
            <span className="trust-rule" aria-hidden="true" />
            <span className="trust-item">
              <strong>Q3 ’26</strong>
              <span className="trust-label">TestFlight</span>
            </span>
          </div>
          <div className="index-mark" aria-hidden="true">
            001 / 26
          </div>
        </footer>
      </div>
    </div>
  );
}
