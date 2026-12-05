import React, { useEffect, useRef, useState } from 'react';

function Counter({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1700;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);

  return <span ref={ref}>{String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}</span>;
}

const STATS = [
  { k: 'stat_years', v: 12, plus: false },
  { k: 'stat_desserts', v: 60, plus: true },
  { k: 'stat_clients', v: 25000, plus: true },
  { k: 'stat_awards', v: 14, plus: false },
];

export default function AboutPage({ t, products }) {
  const photos = products.map((p) => p.img).filter(Boolean);
  const gallery = photos.slice(0, 6);
  const storyImg = photos[1] || photos[0];

  return (
    <div className="ab">
      <style>{`
.ab-hero{padding:clamp(44px,7vw,84px) 0 clamp(28px,4vw,48px)}
.ab-story{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(28px,6vw,90px);align-items:center}
.ab-story-img{border-radius:var(--r-lg);overflow:hidden;aspect-ratio:4/5;background:var(--bg-secondary);box-shadow:var(--shadow)}
.ab-story-img img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.ab-story-img:hover img{transform:scale(1.05)}
.ab-story-text p{color:var(--text-muted);font-size:1.08rem;margin-top:20px;max-width:54ch}

.ab-chefs{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,3vw,40px);margin-top:44px}
.ab-chef{display:flex;flex-direction:column;gap:6px}
.ab-mono{width:100%;aspect-ratio:1;border-radius:var(--r-lg);display:grid;place-items:center;margin-bottom:14px;background:var(--card-bg);border:1px solid var(--border);
  font-family:var(--font-display);font-size:clamp(3.5rem,7vw,5.5rem);font-weight:600;color:var(--accent);transition:background-color .4s,color .4s,transform .5s var(--ease)}
.ab-chef:hover .ab-mono{background:var(--accent);color:var(--on-accent);transform:translateY(-6px)}
.ab-chef h3{font-family:var(--font-display);font-size:1.7rem;font-weight:600}
.ab-chef span{color:var(--text-muted)}

.ab-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:48px;counter-reset:s}
.ab-step{position:relative;padding:28px 26px 0 0}
.ab-step::before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:var(--border)}
.ab-step::after{content:"";position:absolute;top:-4px;left:0;width:9px;height:9px;border-radius:50%;background:var(--accent)}
.ab-step h3{font-family:var(--font-display);font-size:1.7rem;font-weight:600;margin-bottom:6px}
.ab-step p{color:var(--text-muted);font-size:.95rem}

.ab-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.ab-stat{text-align:center;padding:12px}
.ab-stat b{display:block;font-family:var(--font-display);font-size:clamp(2.8rem,6vw,4.6rem);font-weight:600;color:var(--accent);line-height:1}
.ab-stat span{display:block;margin-top:10px;color:var(--text-muted);font-size:.95rem}

.ab-gal{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:180px;gap:14px;margin-top:44px}
.ab-gal div{border-radius:var(--r-md);overflow:hidden;background:var(--bg-secondary)}
.ab-gal div:nth-child(1){grid-column:span 2;grid-row:span 2}
.ab-gal div:nth-child(4){grid-row:span 2}
.ab-gal div:nth-child(5){grid-column:span 2}
.ab-gal img{width:100%;height:100%;object-fit:cover;transition:transform 1s var(--ease)}
.ab-gal div:hover img{transform:scale(1.07)}

@media (max-width:900px){
  .ab-story{grid-template-columns:1fr}.ab-story-img{aspect-ratio:4/3}
  .ab-chefs{grid-template-columns:1fr}.ab-mono{aspect-ratio:2/1}
  .ab-steps{grid-template-columns:1fr 1fr;row-gap:36px}
  .ab-stats{grid-template-columns:1fr 1fr}
  .ab-gal{grid-template-columns:1fr 1fr;grid-auto-rows:150px}
  .ab-gal div:nth-child(n){grid-column:auto;grid-row:auto}
  .ab-gal div:nth-child(1){grid-column:span 2;grid-row:span 2}
}
`}</style>

      <div className="gm-container ab-hero">
        <h1 className="gm-title">{t('about_title')}</h1>
        <p className="gm-sub">{t('about_sub')}</p>
      </div>

      <section className="gm-section" style={{ paddingTop: 24 }}>
        <div className="gm-container ab-story">
          <div className="ab-story-img reveal">{storyImg && <img src={storyImg} alt="" loading="lazy" />}</div>
          <div className="ab-story-text reveal">
            <h2 className="gm-title" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>{t('about_story_title')}</h2>
            <p>{t('about_story_p1')}</p>
            <p>{t('about_story_p2')}</p>
          </div>
        </div>
      </section>

      <section className="gm-section alt">
        <div className="gm-container">
          <h2 className="gm-title reveal" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>{t('about_chefs_title')}</h2>
          <div className="ab-chefs">
            {[1, 2, 3].map((n) => (
              <div key={n} className="ab-chef reveal">
                <div className="ab-mono">{t(`chef_${n}_name`).charAt(0)}</div>
                <h3>{t(`chef_${n}_name`)}</h3>
                <span>{t(`chef_${n}_role`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gm-section">
        <div className="gm-container">
          <h2 className="gm-title reveal" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>{t('about_process_title')}</h2>
          <div className="ab-steps">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="ab-step reveal">
                <h3>{t(`step_${n}_t`)}</h3>
                <p>{t(`step_${n}_d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gm-section alt" style={{ paddingBlock: 'clamp(44px,6vw,80px)' }}>
        <div className="gm-container ab-stats">
          {STATS.map((s) => (
            <div key={s.k} className="ab-stat reveal">
              <b><Counter to={s.v} />{s.plus ? '+' : ''}</b>
              <span>{t(s.k)}</span>
            </div>
          ))}
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="gm-section">
          <div className="gm-container">
            <h2 className="gm-title reveal" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>{t('about_gallery_title')}</h2>
            <div className="ab-gal">
              {gallery.map((src, i) => (<div key={i} className="reveal"><img src={src} alt="" loading="lazy" /></div>))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
