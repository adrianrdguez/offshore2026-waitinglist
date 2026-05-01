import { DawnMeshBackground } from './dawn-mesh-background';
import { WaitlistForm } from './waitlist-form';

export function LandingCard() {
  return (
    <div className="landing-card">
      <DawnMeshBackground />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="overlay" aria-hidden="true" />

      <div className="content">
        <header className="top">
          <div className="wordmark" aria-label="Offshore">
            <span className="wordmark-dot" aria-hidden="true" />
            <span className="wordmark-text">Offshore</span>
          </div>
          <div className="eyebrow">
            A NEW SURF APP <span className="eyebrow-dot">·</span> 2026
          </div>
        </header>

        <div className="hairline" aria-hidden="true" />

        <aside className="margin-note" aria-hidden="true">
          <span className="margin-note-line" />
          <span className="margin-note-text">
            N 33° 39′
            <br />
            W 118° 00′
          </span>
        </aside>

        <main className="stage">
          <div className="hero">
            <h1 className="headline">
              Find your wave.
              <br />
              Find your <span className="crew">crew</span>.
            </h1>
            <p className="subhead">
              The human layer around surfing — your level, your spots, your lineup.
            </p>
          </div>

          <div className="form-plate">
            <div className="form-plate-label">
              <span className="form-plate-index">— 01</span>
              <span className="form-plate-title">Join the waitlist</span>
            </div>
            <WaitlistForm />
          </div>
        </main>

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
