import React from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function FavoritesPage(props) {
  const { t, products, favorites, clearFavs, addAllFavsToCart, openCart, navigate } = props;
  const items = favorites.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <div className="fp">
      <style>{`
.fp-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;padding:clamp(44px,7vw,84px) 0 32px}
.fp-actions{display:flex;gap:10px;flex-wrap:wrap}
.fp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:24px;padding-bottom:clamp(56px,8vw,100px)}
.fp-item{animation:fadeInUp .55s var(--ease) both}
.fp-empty{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:60px 0 130px;color:var(--text-muted)}
.fp-empty svg{color:var(--accent)}
.fp-empty h2{font-family:var(--font-display);font-size:2.4rem;font-weight:600;color:var(--text-primary)}
`}</style>

      <div className="gm-container">
        <div className="fp-head">
          <div>
            <h1 className="gm-title">{t('fav_title')}</h1>
            <p className="gm-sub">{t('fav_sub')}</p>
          </div>
          {items.length > 0 && (
            <div className="fp-actions">
              <button className="gm-btn gm-btn-ghost" onClick={clearFavs}>{t('fav_clear')}</button>
              <button className="gm-btn gm-btn-ghost" onClick={addAllFavsToCart}>{t('fav_move_all')}</button>
              <button className="gm-btn gm-btn-primary" onClick={openCart}>{t('fav_checkout')}</button>
            </div>
          )}
        </div>

        {items.length === 0 ? (
          <div className="fp-empty">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20s-7-4.6-9-9.2C1.6 7.4 4 4 7.4 4c2 0 3.5 1 4.6 2.6C13.1 5 14.6 4 16.6 4 20 4 22.4 7.4 21 10.8 19 15.4 12 20 12 20z" />
            </svg>
            <h2>{t('fav_empty')}</h2>
            <p>{t('fav_empty_text')}</p>
            <button className="gm-btn gm-btn-primary" onClick={() => navigate('catalog')}>{t('fav_to_catalog')}</button>
          </div>
        ) : (
          <div className="fp-grid">
            {items.map((p, i) => (
              <div key={p.id} className="fp-item" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                <ProductCard product={p} {...props} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
