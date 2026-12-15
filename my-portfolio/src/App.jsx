import { useState } from 'react';
import './App.css';

const PAGES = ['Home', 'About', 'Hobbies', 'Contact'];

const HOBBIES = [
  ['01', 'Painting', 'Soft colors, calm brushstrokes, and visual mood boards.'],
  ['02', 'Dancing', 'Rhythm, movement, and good energy whenever music plays.'],
  ['03', 'Singing', 'Quiet melodies, acoustic vibes, and unwinding through songs.'],
  ['04', 'Cooking', 'Warm comfort food, simple ingredients, and everyday experiments.'],
  ['05', 'Learning New Things', 'Curious minds, fresh skills, and resourceful ideas.'],
];

function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#FFE3EE" stroke="#E47A9F" strokeWidth="2" />
      <circle cx="31" cy="15" r="4.5" fill="#FFBFD6" />
      <path
        d="M27.5 14V28.5C27.5 32.5 24.8 35 21 35C17.8 35 15.8 33.1 15.4 30.2"
        stroke="#B83B68"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="34.5" cy="14.5" r="2.5" fill="#D94E7F" />
    </svg>
  );
}

export default function App() {
  const [page, setPage] = useState('Home');

  return (
    <div className="studio">
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />

      <header className="topbar">
        <div className="wrap topbar-row">
          <button type="button" className="brand" onClick={() => setPage('Home')}>
            <Logo size={30} />
            <span>Jiel Jamine</span>
          </button>

          <nav className="nav" aria-label="Page switcher">
            {PAGES.map((p) => (
              <button
                key={p}
                type="button"
                className={page === p ? 'active' : ''}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="stage">
        {page === 'Home' && (
          <section className="wrap hero">
            <div className="hero-copy">
              <span className="pill">Soft &bull; Creative &bull; Madiskarte</span>
              <h1>
                Hey, I&rsquo;m <em>Jiel Pilande Jamine</em>.
              </h1>
              <p>
                Just a simple person figuring things out one day at a time—into
                soft colors, music, good food, and picking up new skills whenever
                I can.
              </p>
              <div className="btns">
                <button type="button" className="btn primary" onClick={() => setPage('About')}>
                  About Me
                </button>
                <button type="button" className="btn ghost" onClick={() => setPage('Hobbies')}>
                  Explore Hobbies
                </button>
              </div>
            </div>

            <div className="hero-art">
              <div className="art-frame">
                <div className="art-ring">
                  <Logo size={114} />
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'About' && (
          <section className="wrap card">
            <span className="pill">About</span>
            <h2>Simple, grounded, and madiskarte</h2>
            <p className="bio">
              I&rsquo;m a 3rd-year BSIT student who enjoys neat ideas, calm
              details, and finding practical ways through everyday challenges.
            </p>
            <div className="stat-strip">
              <div>
                <small>Track</small>
                <strong>BSIT (3rd Year)</strong>
              </div>
              <div>
                <small>Mindset</small>
                <strong>Simple &amp; madiskarte</strong>
              </div>
            </div>
          </section>
        )}

        {page === 'Hobbies' && (
          <section className="wrap card">
            <span className="pill">Hobbies &amp; Interests</span>
            <h2>Things that keep me inspired</h2>
            <div className="hobby-grid">
              {HOBBIES.map(([num, title, note]) => (
                <article key={num} className="hobby-tile">
                  <span className="num">{num}</span>
                  <h3>{title}</h3>
                  <p>{note}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'Contact' && (
          <section className="wrap card">
            <span className="pill">Contact</span>
            <h2>Let&rsquo;s connect</h2>
            <div className="contact-stack">
              <div className="contact-line">
                <span>Facebook</span>
                <strong>Jiel Pilande Jamine</strong>
              </div>
              <div className="contact-line">
                <span>Gmail</span>
                <a href="mailto:jaminejiel@gmail.com">jaminejiel@gmail.com</a>
              </div>
              <div className="contact-line">
                <span>Mobile</span>
                <a href="tel:09465929337">09465929337</a>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="foot">
        <div className="wrap foot-row">
          <span>Jiel Pilande Jamine</span>
          <span className="foot-page">{page}</span>
        </div>
      </footer>
    </div>
  );
}