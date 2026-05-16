import { useState, useEffect } from "react";
import "./App.css";

// ── DATA PRIBADI ──────────────────────────────────────────────
const nama = "Muhamad Ilham Syihabudin";
const pekerjaan = "Fotografer";
const tanggalLahir = new Date("2004-11-07"); 

// ── FILM FAVORIT ─────────────────────────────────────────────
const filmFavorit = [
  {
    judul: "Interstellar",
    genre: "Sci-Fi · Drama",
    tahun: 2014,
    emoji: "🚀",
    desc: "Perjalanan menembus galaksi demi menyelamatkan umat manusia dari kepunahan.",
  },
  {
    judul: "Dune: Part Two",
    genre: "Sci-Fi · Epic",
    tahun: 2024,
    emoji: "🏜️",
    desc: "Paul Atreides bangkit menjadi legenda di antara pasir dan takdir yang telah tertulis.",
  },
  {
    judul: "Your Name",
    genre: "Animasi · Romance",
    tahun: 2016,
    emoji: "🌠",
    desc: "Dua jiwa yang tertukar lintas waktu, terikat oleh benang merah yang tak terputus.",
  },
];

// ── FUNGSI ZODIAC ─────────────────────────────────────────────
function getZodiac(date) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19))
    return { sign: "Capricorn", symbol: "♑", element: "Bumi", lucky: "Biru Tua" };
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18))
    return { sign: "Aquarius", symbol: "♒", element: "Udara", lucky: "Biru Elektrik" };
  if ((m === 2 && d >= 19) || (m === 3 && d <= 20))
    return { sign: "Pisces", symbol: "♓", element: "Air", lucky: "Lavender" };
  if ((m === 3 && d >= 21) || (m === 4 && d <= 19))
    return { sign: "Aries", symbol: "♈", element: "Api", lucky: "Merah" };
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20))
    return { sign: "Taurus", symbol: "♉", element: "Bumi", lucky: "Hijau" };
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20))
    return { sign: "Gemini", symbol: "♊", element: "Udara", lucky: "Kuning" };
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22))
    return { sign: "Cancer", symbol: "♋", element: "Air", lucky: "Perak" };
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22))
    return { sign: "Leo", symbol: "♌", element: "Api", lucky: "Emas" };
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22))
    return { sign: "Virgo", symbol: "♍", element: "Bumi", lucky: "Hijau Tua" };
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22))
    return { sign: "Libra", symbol: "♎", element: "Udara", lucky: "Pink" };
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21))
    return { sign: "Scorpio", symbol: "♏", element: "Air", lucky: "Hitam" };
  return { sign: "Sagittarius", symbol: "♐", element: "Api", lucky: "Ungu" };
}

function formatTanggal(date) {
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ── KOMPONEN BINTANG ──────────────────────────────────────────
function Stars() {
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 4,
  }));

  return (
    <div className="stars-container" aria-hidden="true">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// ── KOMPONEN UTAMA ─────────────────────────────────────────────
export default function App() {
  const [zodiacResult, setZodiacResult] = useState(null);
  const [showZodiac, setShowZodiac] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  const handleCekZodiac = () => {
    const result = getZodiac(tanggalLahir);
    setZodiacResult(result);
    setShowZodiac(true);
    alert(
      `✨ Zodiac kamu adalah ${result.symbol} ${result.sign}!\n` +
        `🌿 Elemen: ${result.element}\n` +
        `🍀 Warna Keberuntungan: ${result.lucky}`
    );
  };

  const zodiac = getZodiac(tanggalLahir);

  return (
    <div className={`app ${mounted ? "app--mounted" : ""}`}>
      <Stars />

      {/* ── ORBS BACKGROUND ── */}
      <div className="orb orb--1" aria-hidden="true" />
      <div className="orb orb--2" aria-hidden="true" />
      <div className="orb orb--3" aria-hidden="true" />

      <main className="container">
        {/* ── HEADER / PERKENALAN ── */}
        <section className="hero" aria-label="Perkenalan diri">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Selamat Datang di Portofolio
          </div>

          <div className="hero__avatar">
            <span className="hero__avatar-letter">
              {nama.charAt(0)}
            </span>
            <div className="hero__zodiac-badge" title={zodiac.sign}>
              {zodiac.symbol}
            </div>
          </div>

          <h1 className="hero__name">{nama}</h1>
          <p className="hero__job">{pekerjaan}</p>

          <div className="hero__meta">
            <div className="meta-chip">
              <span className="meta-chip__icon">📅</span>
              <span>{formatTanggal(tanggalLahir)}</span>
            </div>
            <div className="meta-chip">
              <span className="meta-chip__icon">{zodiac.symbol}</span>
              <span>{zodiac.sign} · {zodiac.element}</span>
            </div>
          </div>
        </section>

        {/* ── ZODIAC SECTION ── */}
        <section className="card zodiac-section" aria-label="Cek Zodiac">
          <div className="card__header">
            <h2 className="card__title">✨ Zodiac Checker</h2>
            <p className="card__subtitle">
              Temukan zodiac berdasarkan tanggal lahirmu
            </p>
          </div>

          <button className="btn-zodiac" onClick={handleCekZodiac}>
            <span className="btn-zodiac__ripple" />
            <span className="btn-zodiac__icon">🔮</span>
            Cek Zodiac Saya
            <span className="btn-zodiac__arrow">→</span>
          </button>

          {showZodiac && zodiacResult && (
            <div className="zodiac-result">
              <div className="zodiac-result__symbol">{zodiacResult.symbol}</div>
              <div className="zodiac-result__info">
                <h3 className="zodiac-result__name">{zodiacResult.sign}</h3>
                <div className="zodiac-result__tags">
                  <span className="tag tag--element">🌿 {zodiacResult.element}</span>
                  <span className="tag tag--lucky">🍀 {zodiacResult.lucky}</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ── FILM FAVORIT ── */}
        <section aria-label="Film Favorit">
          <div className="section-header">
            <h2 className="section-title">🎬 Film Favorit</h2>
            <span className="section-count">Top 3</span>
          </div>

          <div className="films-grid">
            {filmFavorit.map((film, idx) => (
              <article key={idx} className="film-card" style={{ "--i": idx }}>
                <div className="film-card__rank">#{idx + 1}</div>
                <div className="film-card__emoji">{film.emoji}</div>
                <div className="film-card__content">
                  <h3 className="film-card__title">{film.judul}</h3>
                  <div className="film-card__meta">
                    <span className="film-card__genre">{film.genre}</span>
                    <span className="film-card__year">{film.tahun}</span>
                  </div>
                  <p className="film-card__desc">{film.desc}</p>
                </div>
                <div className="film-card__glow" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p>Dibuat dengan 💫 React + Vite · {new Date().getFullYear()}</p>
        </footer>
      </main>
    </div>
  );
}
