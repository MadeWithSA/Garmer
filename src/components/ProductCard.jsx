import React, { useState } from 'react';

const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#E6CCB2"/><text x="200" y="262" text-anchor="middle" font-family="Georgia,serif" font-size="48" fill="#B88655">Garmer</text></svg>'
  );

const Svg = ({ d, size = 18, fill }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const HEART = 'M12 20s-7-4.6-9-9.2C1.6 7.4 4 4 7.4 4c2 0 3.5 1 4.6 2.6C13.1 5 14.6 4 16.6 4 20 4 22.4 7.4 21 10.8 19 15.4 12 20 12 20z';

export default function ProductCard({ product, t, loc, fmt, isFav, toggleFav, addToCart, openQuickView }) {
  const [qty, setQty] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [broken, setBroken] = useState(false);
  const fav = isFav(product.id);

  return (
    <article className="pc">
      <style>{`
.pc{position:relative;display:flex;flex-direction:column;background:var(--card-bg);border:1px solid var(--border);border-radius:var(--r-md);overflow:hidden;
  transition:transform .45s var(--ease),box-shadow .45s var(--ease),border-color .3s,background-color .45s}
.pc:hover{transform:translateY(-8px);box-shadow:var(--glow);border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.pc-media{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--bg-secondary);cursor:pointer}
.pc-media.loading::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--accent) 16%,transparent) 50%,transparent 70%);
  background-size:200% 100%;animation:shimmer 1.4s linear infinite}
.pc-media img{width:100%;height:100%;object-fit:cover;opacity:0;transition:transform .9s var(--ease),opacity .6s}
.pc-media img.ok{opacity:1}
.pc:hover .pc-media img{transform:scale(1.06)}
.pc-badge{position:absolute;top:12px;left:12px;padding:5px 12px;border-radius:var(--r-pill);font-size:.74rem;font-weight:700;background:var(--accent);color:var(--on-accent)}
.pc-fav{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;
  background:var(--glass-bg);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--text-primary);transition:transform .3s var(--ease),color .3s}
.pc-fav:hover{transform:scale(1.1);color:var(--accent)}
.pc-fav.on{color:#D6453D}
.pc-fav.on svg{animation:heartPop .5s var(--ease)}
.pc-qv{position:absolute;left:12px;right:12px;bottom:12px;padding:10px;border-radius:var(--r-pill);font-size:.84rem;font-weight:600;text-align:center;
  background:var(--glass-bg);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;transform:translateY(12px);transition:opacity .35s,transform .45s var(--ease)}
.pc:hover .pc-qv,.pc-qv:focus-visible{opacity:1;transform:none}
@media (hover:none){.pc-qv{display:none}}
.pc-body{display:flex;flex-direction:column;gap:6px;padding:18px 18px 20px;flex:1}
.pc-cat{font-size:.78rem;color:var(--accent);font-weight:600}
.pc-name{font-family:var(--font-display);font-size:1.5rem;font-weight:600;line-height:1.15}
.pc-desc{font-size:.88rem;color:var(--text-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.7em}
.pc-price{font-family:var(--font-display);font-size:1.55rem;font-weight:600;margin-top:auto;padding-top:8px}
.pc-row{display:flex;gap:8px;align-items:center;margin-top:6px}
.pc-qty{display:inline-flex;align-items:center;border:1px solid var(--border);border-radius:var(--r-pill);flex:none}
.pc-qty button{width:30px;height:38px;display:grid;place-items:center;transition:color .2s}
.pc-qty button:hover{color:var(--accent)}
.pc-qty span{min-width:20px;text-align:center;font-weight:600;font-size:.9rem}
.pc-add{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;border-radius:var(--r-pill);font-weight:600;font-size:.88rem;
  background:var(--accent);color:var(--on-accent);transition:transform .3s var(--ease),box-shadow .3s}
.pc-add:hover{transform:translateY(-2px);box-shadow:var(--glow)}
.pc-add:active{transform:scale(.97)}
@keyframes heartPop{0%{transform:scale(1)}40%{transform:scale(1.4)}100%{transform:scale(1)}}
`}</style>

      <div className={'pc-media' + (loaded || broken ? '' : ' loading')} onClick={() => openQuickView(product)}>
        <img
          src={broken ? FALLBACK : product.img}
          alt={loc(product.name)}
          loading="lazy"
          className={loaded || broken ? 'ok' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setBroken(true)}
        />
        {product.badge && <span className="pc-badge">{t('badge_' + product.badge)}</span>}
        <button
          className={'pc-fav' + (fav ? ' on' : '')}
          onClick={(e) => { e.stopPropagation(); toggleFav(product.id); }}
          aria-pressed={fav}
          aria-label={t(fav ? 'remove_fav' : 'add_fav')}
        >
          <Svg d={HEART} fill={fav} />
        </button>
        <button className="pc-qv" onClick={(e) => { e.stopPropagation(); openQuickView(product); }}>{t('quick_view')}</button>
      </div>

      <div className="pc-body">
        <span className="pc-cat">{t('cat_' + product.category)}</span>
        <h3 className="pc-name">{loc(product.name)}</h3>
        <p className="pc-desc">{loc(product.desc)}</p>
        <div className="pc-price">{fmt(product.price)}</div>
        <div className="pc-row">
          <div className="pc-qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="−"><Svg d="M5 12h14" size={14} /></button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="+"><Svg d="M12 5v14M5 12h14" size={14} /></button>
          </div>
          <button className="pc-add" onClick={() => { addToCart(product.id, qty); setQty(1); }}>
            <Svg d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2" size={16} />
            {t('add_to_cart')}
          </button>
        </div>
      </div>
    </article>
  );
}
