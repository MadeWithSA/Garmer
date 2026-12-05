import React, { useEffect, useRef } from 'react';
import ProductCard from '../components/ProductCard.jsx';

const HERO_FALLBACK = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1100&q=80';

const Diamond = () => (
  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M6 0l6 6-6 6-6-6z" fill="currentColor" /></svg>
);

export default function HomePage(props) {
  const { t, loc, fmt, products, navigate, festive } = props;
  const visualRef = useRef(null);

  // Лёгкий параллакс героя (пишем CSS-переменную напрямую, без ререндеров)
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (visualRef.current) visualRef.current.style.setProperty('--py', String(window.scrollY));
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  const best = products.filter((p) => p.badge === 'bestseller');
  const hits = (best.length ? best : products).slice(0, 4);
  const heroProduct = hits[0] || products[0];
  const heroImg = (heroProduct && heroProduct.img) || HERO_FALLBACK;
  const marquee = [1, 2, 3, 4, 5, 6].map((n) => t('marquee_' + n));

  return (
    <div className="hp">
      <style>{`
.hp-hero{position:relative;overflow:hidden}
.hp-hero:before,.hp-hero:after{content:"✦";position:absolute;z-index:1;pointer-events:none;color:var(--accent-gold);
  opacity:.48;font-size:clamp(22px,3vw,38px);animation:hpTwinkle 3.8s ease-in-out infinite}
.hp-hero:before{top:9%;left:5%}.hp-hero:after{right:5%;bottom:12%;animation-delay:1.8s}
@keyframes hpTwinkle{0%,100%{transform:scale(.8) rotate(0);opacity:.25}50%{transform:scale(1.2) rotate(35deg);opacity:.8}}
.hp-winter-note{display:inline-flex;align-items:center;gap:9px;margin-top:22px;padding:10px 15px;border:1px solid color-mix(in srgb,var(--accent) 35%,var(--border));
  border-radius:999px;background:var(--glass-bg);backdrop-filter:blur(12px);color:var(--text-muted);font-size:.88rem}
.hp-winter-note span{color:var(--accent);font-size:1.1rem}
.hp-hero-in{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(24px,5vw,72px);align-items:center;min-height:min(820px,calc(100vh - var(--header-h)));padding-top:40px;padding-bottom:56px}
.hp-eyebrow{display:inline-block;color:var(--accent);font-weight:600;font-size:.92rem;margin-bottom:18px;animation:fadeInUp .8s var(--ease) both}
.hp-title{font-family:var(--font-display);font-weight:600;font-size:clamp(3.1rem,7.4vw,6.4rem);line-height:.98;letter-spacing:-.02em;}
.hp-ny{display:flex;width:fit-content;align-items:center;gap:8px;padding:6px 16px;margin-bottom:16px;border:1px solid var(--accent);border-radius:var(--r-pill);color:var(--accent);font-weight:700;font-size:.88rem;animation:fadeInUp .7s var(--ease) both,glowPulse 3s ease-in-out infinite}
.hp-word{display:inline-block;animation:wordIn .9s var(--ease) both}
.hp-sub{color:var(--text-muted);font-size:1.08rem;max-width:46ch;margin-top:24px;animation:fadeInUp .9s .18s var(--ease) both}
.hp-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:36px;animation:fadeInUp .9s .28s var(--ease) both}
.hp-visual{position:relative;justify-self:center;width:min(460px,100%);transform:translateY(calc(var(--py,0) * -0.06px));will-change:transform}
.hp-visual::before{content:"";position:absolute;inset:34px -22px -22px 34px;border:1px solid var(--accent);border-radius:999px 999px var(--r-lg) var(--r-lg);opacity:.55}
.hp-arch{position:relative;aspect-ratio:4/5.2;border-radius:999px 999px var(--r-lg) var(--r-lg);overflow:hidden;background:var(--bg-secondary);box-shadow:var(--shadow);
  animation:scaleIn 1.1s .1s var(--ease) both}
.hp-arch img{width:100%;height:100%;object-fit:cover;transform:scale(1.08);transform:translateY(calc(var(--py,0) * 0.03px)) scale(1.08)}
.hp-float{position:absolute;left:-26px;bottom:44px;display:flex;flex-direction:column;gap:2px;padding:14px 20px;border-radius:var(--r-md);
  background:var(--glass-bg);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid var(--border);box-shadow:var(--shadow);animation:float 6s ease-in-out infinite}
.hp-float b{font-family:var(--font-display);font-size:1.25rem;font-weight:600}
.hp-float span{color:var(--accent);font-weight:700;font-size:.9rem}

.hp-balls{position:absolute;top:-4px;left:0;right:0;height:0;pointer-events:none;z-index:3}
.hp-ball{position:absolute;top:0;width:var(--s);transform-origin:50% 0;animation:swing 4s ease-in-out infinite}
.hp-ball::before{content:"";display:block;width:1px;height:var(--l);background:var(--text-muted);margin:0 auto}
.hp-ball i{display:block;position:relative;width:var(--s);height:var(--s);border-radius:50%;background:var(--c);box-shadow:inset -6px -8px 12px rgba(0,0,0,.2),0 8px 16px rgba(0,0,0,.2)}
.hp-ball i::after{content:"";position:absolute;top:18%;left:22%;width:20%;height:20%;border-radius:50%;background:rgba(255,248,236,.7)}
.hp-marq{border-block:1px solid var(--border);background:var(--bg-secondary);overflow:hidden;padding:22px 0}
.hp-track{display:flex;width:max-content;animation:marquee 36s linear infinite}
.hp-marq:hover .hp-track{animation-play-state:paused}
.hp-track span{display:inline-flex;align-items:center;gap:40px;padding-right:40px;font-family:var(--font-display);font-size:clamp(1.3rem,2.4vw,1.9rem);font-weight:500;white-space:nowrap}
.hp-track svg{color:var(--accent)}

.hp-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:44px}
.hp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:24px}

.hp-phil{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,6vw,96px);align-items:start}
.hp-phil-text{color:var(--text-muted);font-size:1.1rem;margin-top:22px;max-width:50ch}
.hp-phil-list{display:flex;flex-direction:column}
.hp-phil-item{padding:26px 0;border-top:1px solid var(--border)}
.hp-phil-item:last-child{border-bottom:1px solid var(--border)}
.hp-phil-item h3{font-family:var(--font-display);font-size:1.8rem;font-weight:600;margin-bottom:6px}
.hp-phil-item p{color:var(--text-muted)}

.hp-rev{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,4vw,56px);margin-top:44px}
.hp-q{display:flex;flex-direction:column;gap:20px}
.hp-q p{font-family:var(--font-display);font-size:clamp(1.35rem,2vw,1.7rem);line-height:1.3;font-weight:500}
.hp-who{display:flex;align-items:center;gap:12px;color:var(--text-muted);font-size:.92rem}
.hp-av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--on-accent);font-weight:700}

@media (max-width:900px){
  .hp-hero-in{grid-template-columns:1fr;min-height:0;padding-top:28px}
  .hp-visual{order:-1;width:min(340px,86%)}
  .hp-float{left:-10px}
  .hp-phil,.hp-rev{grid-template-columns:1fr}
}
`}</style>

      {/* HERO */}
      <section className="hp-hero">
        <div className="gm-container hp-hero-in">
          <div>
            {festive && <span className="hp-ny">✦ {t('ny_greeting')}</span>}
            <span className="hp-eyebrow">{t('hero_eyebrow')}</span>
            <h1 className="hp-title">{t('hero_title').split(' ').map((w, i) => (<React.Fragment key={i}><span className="hp-word" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>{w}</span>{' '}</React.Fragment>))}</h1>
            <p className="hp-sub">{t('hero_subtitle')}</p>
            <div className="hp-cta">
              <button className="gm-btn gm-btn-primary" onClick={() => navigate('catalog')}>{t('hero_cta')}</button>
              <button className="gm-btn gm-btn-ghost" onClick={() => navigate('about')}>{t('hero_cta2')}</button>
            </div>
            {festive && <div className="hp-winter-note"><span>❄</span> Тёплые моменты начинаются с чего-то сладкого <span>✦</span></div>}
          </div>
          <div className="hp-visual" ref={visualRef}>
            <div className="hp-arch"><img src={heroImg} alt="" onError={(e) => { e.currentTarget.src = HERO_FALLBACK; }} /></div>
            {festive && (
              <div className="hp-balls" aria-hidden="true">
                {[['14%', 58, 46, 'var(--berry)', '0s'], ['44%', 96, 40, 'var(--accent-gold)', '-1.4s'], ['74%', 70, 50, 'var(--pine)', '-2.6s']].map(([left, len, size, c, d], i) => (
                  <div key={i} className="hp-ball" style={{ left, '--l': len + 'px', '--s': size + 'px', '--c': c, animationDelay: d }}><i /></div>
                ))}
              </div>
            )}
            {heroProduct && (
              <div className="hp-float">
                <b>{loc(heroProduct.name)}</b>
                <span>{fmt(heroProduct.price)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="hp-marq" aria-hidden="true">
        <div className="hp-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {marquee.map((m, i) => (<React.Fragment key={i}>{m}<Diamond /></React.Fragment>))}
            </span>
          ))}
        </div>
      </div>

      {/* BESTSELLERS */}
      <section className="gm-section">
        <div className="gm-container">
          <div className="hp-head reveal">
            <div>
              <h2 className="gm-title">{t('home_bestsellers')}</h2>
              <p className="gm-sub">{t('home_bestsellers_sub')}</p>
            </div>
            <button className="gm-btn gm-btn-ghost" onClick={() => navigate('catalog')}>{t('view_all')}</button>
          </div>
          <div className="hp-grid">
            {hits.map((p) => (<div key={p.id} className="reveal"><ProductCard product={p} {...props} /></div>))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="gm-section alt">
        <div className="gm-container hp-phil">
          <div className="reveal">
            <h2 className="gm-title">{t('philosophy_title')}</h2>
            <p className="hp-phil-text">{t('philosophy_text')}</p>
          </div>
          <div className="hp-phil-list">
            {[1, 2, 3].map((n) => (
              <div key={n} className="hp-phil-item reveal">
                <h3>{t(`phil_${n}_t`)}</h3>
                <p>{t(`phil_${n}_d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="gm-section">
        <div className="gm-container">
          <h2 className="gm-title reveal">{t('reviews_title')}</h2>
          <div className="hp-rev">
            {[1, 2, 3].map((n) => (
              <figure key={n} className="hp-q reveal" style={{ margin: 0 }}>
                <p>{t(`review_${n}_text`)}</p>
                <figcaption className="hp-who">
                  <span className="hp-av">{t(`review_${n}_name`).charAt(0)}</span>
                  {t(`review_${n}_name`)}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
