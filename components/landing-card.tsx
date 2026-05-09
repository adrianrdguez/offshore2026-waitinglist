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

      <div className="issue-banner" role="presentation">
        <div className="issue-banner-inner">
          <span className="issue-banner-star" aria-hidden="true">★</span>
          <span>VOL. 01</span>
          <span className="issue-banner-sep" aria-hidden="true">·</span>
          <span>LAUNCH ISSUE</span>
          <span className="issue-banner-sep" aria-hidden="true">·</span>
          <span>THE SURFER’S APP</span>
          <span className="issue-banner-sep" aria-hidden="true">·</span>
          <span>EST. 2026</span>
          <span className="issue-banner-sep" aria-hidden="true">·</span>
          <span>WORLDWIDE</span>
          <span className="issue-banner-star" aria-hidden="true">★</span>
        </div>
      </div>

      <div className="content">
        <header className="top">
          <div className="wordmark" aria-label="Offshore">
            <span className="wordmark-dot" aria-hidden="true" />
            <span className="wordmark-text">Offshore</span>
          </div>
          <span className="header-logo" aria-hidden="true">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
              <g transform="rotate(-48 50 14)">
                <path d="M 50,14 C 60,30 60,74 50,86 C 40,74 40,30 50,14 Z" strokeWidth="3" />
                <path d="M 50,20 C 56,32 56,70 50,80 C 44,70 44,32 50,20 Z" strokeWidth="1" />
                <path d="M 50,14 L 50,86" strokeWidth="1" />
              </g>
              <g>
                <path d="M 50,14 C 60,30 60,74 50,86 C 40,74 40,30 50,14 Z" strokeWidth="3" />
                <path d="M 50,20 C 56,32 56,70 50,80 C 44,70 44,32 50,20 Z" strokeWidth="1" />
                <path d="M 50,14 L 50,86" strokeWidth="1" />
              </g>
              <g transform="rotate(48 50 14)">
                <path d="M 50,14 C 60,30 60,74 50,86 C 40,74 40,30 50,14 Z" strokeWidth="3" />
                <path d="M 50,20 C 56,32 56,70 50,80 C 44,70 44,32 50,20 Z" strokeWidth="1" />
                <path d="M 50,14 L 50,86" strokeWidth="1" />
              </g>
            </svg>
          </span>
          <div className="eyebrow">
            <span className="eyebrow-star" aria-hidden="true">★</span>
            <span>THE SURFER’S APP</span>
            <span className="eyebrow-star" aria-hidden="true">★</span>
          </div>
        </header>

        <div className="hairline" aria-hidden="true" />

        <main className="stage">
          <div className="hero">
            <h1 className="headline">
              {HEADLINE_LINE_1.map((word, i) => (
                <span className="headline-word" key={`l1-${i}`}>
                  {word}
                  {i < HEADLINE_LINE_1.length - 1 ? ' ' : ''}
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
                    {i < HEADLINE_LINE_2.length - 1 ? ' ' : ''}
                  </span>
                );
              })}
            </h1>
            <p className="subhead">
              Offshore is the human layer of surfing — your level, your crew,
              your spots, your café after. Built for surfers, not for conditions.
            </p>
          </div>

          <aside className="join-column" aria-label="Join the waitlist">
            <div className="join-stamp">
              <span className="join-stamp-no">№ 001</span>
              <span className="join-stamp-bar" aria-hidden="true" />
              <span className="join-stamp-label">WAITLIST</span>
            </div>

            <p className="join-pitch">
              The first <strong>500</strong> ride free for a year and shape what
              ships next. Drop your line below.
            </p>

            <WaitlistForm />

            <ul className="join-perks" aria-label="Founder perks">
              <li>
                <span className="join-perk-mark" aria-hidden="true">★</span>
                <span>Founding 500 — first year on us</span>
              </li>
              <li>
                <span className="join-perk-mark" aria-hidden="true">★</span>
                <span>Early TestFlight — Q3 ’26</span>
              </li>
              <li>
                <span className="join-perk-mark" aria-hidden="true">★</span>
                <span>Direct line into the build</span>
              </li>
            </ul>

            <div className="join-sign">
              <span>BUILT IN BALI</span>
              <span className="join-sign-dot" aria-hidden="true">·</span>
              <span>SHIPPED WORLDWIDE</span>
            </div>
          </aside>
        </main>

        <section className="pillars" aria-label="What makes Offshore different">
          {PILLARS.map((p) => (
            <article className="pillar" key={p.index}>
              <span className="pillar-tag">N<sup>o</sup> {p.index}</span>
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
