import React, { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function CatalogPage(props) {
  const { t, loc, products, categories } = props;
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');

  const counts = useMemo(() => {
    const c = { all: products.length };
    categories.forEach((k) => { c[k] = products.filter((p) => p.category === k).length; });
    return c;
  }, [products, categories]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let r = products.filter((p) => (cat === 'all' || p.category === cat)
      && (!q || loc(p.name).toLowerCase().includes(q) || loc(p.desc).toLowerCase().includes(q)));
    if (sort === 'asc') r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === 'desc') r = [...r].sort((a, b) => b.price - a.price);
    else if (sort === 'name') r = [...r].sort((a, b) => loc(a.name).localeCompare(loc(b.name)));
    return r;
  }, [products, cat, query, sort, loc]);

  return (
    <div className="cp">
      <style>{`
.cp-head{padding:clamp(44px,7vw,84px) 0 28px}
.cp-bar{display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between;position:sticky;top:var(--header-h);z-index:50;
  padding:14px 0;background:var(--bg-primary);border-bottom:1px solid var(--border);transition:background-color .45s}
.cp-pills{display:flex;gap:8px;flex-wrap:wrap}
.cp-pill{padding:9px 18px;border-radius:var(--r-pill);border:1px solid var(--border);font-size:.9rem;font-weight:600;color:var(--text-muted);
  transition:background-color .3s,color .3s,border-color .3s,transform .3s var(--ease)}
.cp-pill:hover{color:var(--text-primary);border-color:var(--accent);transform:translateY(-1px)}
.cp-pill.on{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.cp-pill small{opacity:.7;margin-left:6px;font-weight:600}
.cp-tools{display:flex;gap:10px;flex-wrap:wrap}
.cp-search{position:relative;min-width:230px}
.cp-search svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--text-muted);pointer-events:none}
.cp-search input{padding-left:42px;border-radius:var(--r-pill)}
.cp-sort{border-radius:var(--r-pill);width:auto;min-width:190px}
.cp-count{color:var(--text-muted);font-size:.9rem;margin:22px 0 18px}
.cp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:24px;padding-bottom:clamp(56px,8vw,100px)}
.cp-item{animation:fadeInUp .55s var(--ease) both}
.cp-empty{padding:90px 0 120px;text-align:center;color:var(--text-muted);font-family:var(--font-display);font-size:1.8rem}
@media (max-width:700px){.cp-bar{position:static}.cp-search,.cp-sort{width:100%}.cp-tools{width:100%}}
`}</style>

      <div className="gm-container">
        <div className="cp-head">
          <h1 className="gm-title">{t('catalog_title')}</h1>
          <p className="gm-sub">{t('catalog_sub')}</p>
        </div>

        <div className="cp-bar">
          <div className="cp-pills">
            {['all', ...categories].map((k) => (
              <button key={k} className={'cp-pill' + (cat === k ? ' on' : '')} onClick={() => setCat(k)}>
                {t('cat_' + k)}<small>{counts[k]}</small>
              </button>
            ))}
          </div>
          <div className="cp-tools">
            <label className="cp-search">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <input className="gm-input" type="search" placeholder={t('search_placeholder')} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t('search')} />
            </label>
            <select className="gm-select cp-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">{t('sort_default')}</option>
              <option value="asc">{t('sort_price_asc')}</option>
              <option value="desc">{t('sort_price_desc')}</option>
              <option value="name">{t('sort_name')}</option>
            </select>
          </div>
        </div>

        <p className="cp-count">{t('results_count', { n: list.length })}</p>

        {list.length === 0 ? (
          <div className="cp-empty">{t('no_results')}</div>
        ) : (
          <div className="cp-grid">
            {list.map((p, i) => (
              <div key={p.id} className="cp-item" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                <ProductCard product={p} {...props} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
