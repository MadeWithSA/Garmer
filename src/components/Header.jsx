import React, { useState, useEffect } from 'react';

const ico = (d) => ({ size = 20 } = {}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {(Array.isArray(d) ? d : [d]).map((p, i) => <path key={i} d={p} />)}
  </svg>
);
const IconHeart = ico('M12 20s-7-4.6-9-9.2C1.6 7.4 4 4 7.4 4c2 0 3.5 1 4.6 2.6C13.1 5 14.6 4 16.6 4 20 4 22.4 7.4 21 10.8 19 15.4 12 20 12 20z');
const IconBag = ico('M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2');
const IconLock = ico(['M6 11h12v9H6z', 'M8 11V8a4 4 0 018 0v3']);
const IconOut = ico('M9 4H5v16h4M16 8l4 4-4 4M20 12H9');
const IconMenu = ico('M4 7h16M4 12h16M4 17h16');
const IconClose = ico('M6 6l12 12M18 6L6 18');
const IconDash = ico(['M4 4h7v9H4z', 'M13 4h7v5h-7z', 'M13 11h7v9h-7z', 'M4 15h7v5H4z']);
const IconFlake = ico(['M12 2v20', 'M3.3 7l17.4 10', 'M3.3 17L20.7 7', 'M9.5 3.8L12 6.3l2.5-2.5', 'M9.5 20.2L12 17.7l2.5 2.5']);

const LANG_NAMES = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English', tr: 'Türkçe', kz: 'Қазақша' };

function ThemeIcon({ dark }) {
  return (
    <span className={'hd-theme-ic' + (dark ? ' dark' : '')}>
      <svg className="sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z" />
      </svg>
    </span>
  );
}

function LangSwitch({ t, lang, setLang, langs }) {
  return (
    <div className="hd-lang" role="group" aria-label={t('language')} style={{ '--i': Math.max(0, langs.indexOf(lang)), '--n': langs.length }}>
      <span className="hd-lang-pill" />
      {langs.map((l) => (
        <button key={l} className={l === lang ? 'on' : ''} onClick={() => setLang(l)} aria-pressed={l === lang} title={LANG_NAMES[l] || l}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

const BULBS = ['#E5484D', '#F5B83D', '#3FB37F', '#4A9BE8', '#F28CB1'];

function Garland() {
  const calc = () => Math.ceil(window.innerWidth / 120) + 1;
  const [n, setN] = useState(calc);
  useEffect(() => {
    const on = () => setN(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const segs = [];
  for (let i = 0; i < n; i++) {
    segs.push(
      <svg key={i} className="gl-seg" viewBox="0 0 120 46" width="120" height="46" aria-hidden="true">
        <path d="M0 1 Q60 42 120 1" fill="none" stroke="var(--gl-wire)" strokeWidth="1.6" />
        {[0.2, 0.5, 0.8].map((tt, j) => {
          const x = 120 * tt;
          const y = (1 - tt) * (1 - tt) + tt * tt + 84 * tt * (1 - tt);
          const k = i * 3 + j;
          return (
            <g key={j} className="gl-bulb" style={{ color: BULBS[k % BULBS.length], animationDelay: ((k * 0.37) % 2.4) + 's' }}>
              <rect x={x - 2.5} y={y - 1} width="5" height="6" rx="1" fill="var(--gl-wire)" />
              <ellipse cx={x} cy={y + 12} rx="5" ry="7" fill="currentColor" />
            </g>
          );
        })}
      </svg>
    );
  }
  return <div className="gl" aria-hidden="true">{segs}</div>;
}

export default function Header({
  t, lang, setLang, langs, theme, toggleTheme, page, navigate,
  favCount, cartCount, bump, isAdmin, openLogin, logout, openCart, festive, toggleFestive,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const go = (p) => { setOpen(false); navigate(p); };
  const links = [
    ['home', 'nav_home'],
    ['catalog', 'nav_catalog'],
    ['about', 'nav_about'],
  ];
  const dark = theme === 'dark';

  return (
    <header className={'hd' + (scrolled ? ' scrolled' : '')}>
      <style>{`
.hd{position:sticky;top:0;z-index:200;height:var(--header-h);background:var(--glass-bg);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border-bottom:1px solid transparent;transition:border-color .35s,box-shadow .35s,background-color .45s}
.hd.scrolled{border-color:var(--border);box-shadow:var(--shadow)}
.hd-in{height:100%;display:flex;align-items:center;gap:22px}
.hd-logo{display:flex;flex-direction:column;line-height:1;text-align:left;margin-right:auto}
.hd-logo b{font-family:var(--font-display);font-size:2rem;font-weight:700;letter-spacing:.01em}
.hd-logo small{font-size:.68rem;color:var(--text-muted);margin-top:3px}
.hd-nav{display:flex;gap:4px}
.hd-link{position:relative;padding:10px 16px;font-weight:600;font-size:.94rem;color:var(--text-muted);border-radius:var(--r-pill);transition:color .3s,background-color .3s}
.hd-link:hover{color:var(--text-primary)}
.hd-link.on{color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.hd-tools{display:flex;align-items:center;gap:8px}
.hd-ib{position:relative;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--border);
  transition:transform .3s var(--ease),border-color .3s,color .3s,background-color .3s}
.hd-ib:hover{border-color:var(--accent);color:var(--accent);transform:translateY(-2px)}
.hd-ib.on{color:var(--accent);border-color:var(--accent)}
.hd-badge{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;padding:0 5px;border-radius:var(--r-pill);display:grid;place-items:center;
  background:var(--accent);color:var(--on-accent);font-size:.7rem;font-weight:700;animation:pulseBadge .6s var(--ease) both}
.hd-pill{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 18px;border-radius:var(--r-pill);font-weight:600;font-size:.88rem;
  background:var(--accent);color:var(--on-accent);transition:transform .3s var(--ease),box-shadow .3s}
.hd-pill:hover{transform:translateY(-2px);box-shadow:var(--glow)}
.hd-pill.ghost{background:transparent;color:var(--text-primary);border:1px solid var(--border)}
.hd-pill.ghost:hover{color:var(--accent);border-color:var(--accent);box-shadow:none}
.hd-lang{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);padding:3px;border:1px solid var(--border);border-radius:var(--r-pill)}
.hd-lang button{position:relative;z-index:1;padding:7px 12px;font-size:.78rem;font-weight:700;letter-spacing:.04em;color:var(--text-muted);transition:color .3s}
.hd-lang button.on{color:var(--on-accent)}
.hd-lang-pill{position:absolute;left:3px;top:3px;bottom:3px;width:calc((100% - 6px)/var(--n));border-radius:var(--r-pill);background:var(--accent);
  transform:translateX(calc(var(--i)*100%));transition:transform .45s var(--ease)}
.hd-theme-ic{position:relative;width:20px;height:20px;display:block}
.hd-theme-ic svg{position:absolute;inset:0;transition:transform .7s var(--ease),opacity .4s}
.hd-theme-ic .moon{opacity:0;transform:rotate(-120deg) scale(.2)}
.hd-theme-ic.dark .sun{opacity:0;transform:rotate(120deg) scale(.2)}
.hd-theme-ic.dark .moon{opacity:1;transform:none}
.hd-progress{position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--accent);transform-origin:left;transform:scaleX(0);transition:transform .15s linear;z-index:2}
.hd-festive.on svg{animation:spinSlow 14s linear infinite}
.hd-spark{font-style:normal;font-size:.85rem;color:var(--accent);margin-left:3px;display:inline-block;vertical-align:top;animation:twinkleStar 2.2s ease-in-out infinite}
.gl{--gl-wire:#4A3B30;position:absolute;left:0;right:0;top:100%;height:54px;display:flex;overflow:hidden;pointer-events:none;z-index:3;
  filter:drop-shadow(0 3px 5px rgba(0,0,0,.16))}
.gl::before{content:"";position:absolute;left:-2%;right:-2%;top:-10px;height:28px;opacity:.9;
  background:radial-gradient(ellipse at 12% 100%,#315b3b 0 3px,transparent 4px),
  radial-gradient(ellipse at 28% 100%,#244b32 0 4px,transparent 5px),
  radial-gradient(ellipse at 44% 100%,#315b3b 0 3px,transparent 4px),
  radial-gradient(ellipse at 60% 100%,#244b32 0 4px,transparent 5px),
  radial-gradient(ellipse at 76% 100%,#315b3b 0 3px,transparent 4px),
  radial-gradient(ellipse at 92% 100%,#244b32 0 4px,transparent 5px);
  background-size:100% 100%;pointer-events:none}
.gl-bulb{filter:drop-shadow(0 0 5px currentColor);animation:twinkle 2.4s ease-in-out infinite}
.hd{overflow:visible}
html[data-theme="dark"] .gl{--gl-wire:#A68F78}
.gl-seg{flex:none;display:block}
.gl-bulb{animation:twinkle 2.4s ease-in-out infinite}
.hd-burger{display:none}
.hd-mobile-only{display:none}

.hd-panel{position:fixed;top:var(--header-h);left:0;right:0;bottom:0;z-index:190;background:var(--bg-primary);padding:28px clamp(16px,5vw,40px);
  display:flex;flex-direction:column;gap:22px;transform:translateX(100%);visibility:hidden;transition:transform .5s var(--ease),visibility 0s .5s;overflow:auto}
.hd-panel.open{transform:none;visibility:visible;transition:transform .5s var(--ease)}
.hd-panel .hd-link{font-family:var(--font-display);font-size:2.3rem;font-weight:600;color:var(--text-primary);padding:8px 0;text-align:left;border-radius:0;background:none}
.hd-panel .hd-link.on{color:var(--accent);background:none}
.hd-panel-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}

@media (max-width:960px){
  .hd-nav,.hd-desktop-only{display:none}
  .hd-burger{display:grid}
  .hd-mobile-only{display:flex}
  .hd-logo small{display:none}
}
@media (max-width:420px){.hd-in{gap:10px}.hd-tools{gap:6px}.hd-ib{width:38px;height:38px}}
`}</style>

      {festive && <Garland />}
      <span className="hd-progress" style={{ transform: `scaleX(${progress})` }} />

      <div className="gm-container hd-in">
        <button className="hd-logo" onClick={() => go('home')} aria-label="Garmer">
          <b>Garmer{festive && <i className="hd-spark" aria-hidden="true">✦</i>}</b>
          <small>{t('brand_tagline')}</small>
        </button>

        <nav className="hd-nav" aria-label="Main">
          {links.map(([p, k]) => (
            <button key={p} className={'hd-link' + (page === p ? ' on' : '')} onClick={() => go(p)}>{t(k)}</button>
          ))}
          {isAdmin && (
            <button className={'hd-link' + (page === 'admin' ? ' on' : '')} onClick={() => go('admin')}>{t('nav_admin')}</button>
          )}
        </nav>

        <div className="hd-tools">
          <div className="hd-desktop-only"><LangSwitch t={t} lang={lang} setLang={setLang} langs={langs} /></div>
          <button className="hd-ib hd-desktop-only" onClick={toggleTheme} aria-label={t('theme')} title={t('theme')}><ThemeIcon dark={dark} /></button>

          <button className={'hd-ib hd-festive' + (festive ? ' on' : '')} onClick={toggleFestive} aria-pressed={festive} aria-label={t('festive_toggle')} title={t('festive_toggle')}><IconFlake /></button>
          <button className={'hd-ib' + (page === 'favorites' ? ' on' : '')} onClick={() => go('favorites')} aria-label={t('nav_favorites')} title={t('nav_favorites')}>
            <IconHeart />
            {favCount > 0 && <span key={'f' + bump.fav} className="hd-badge">{favCount}</span>}
          </button>
          <button className="hd-ib" onClick={openCart} aria-label={t('cart')} title={t('cart')}>
            <IconBag />
            {cartCount > 0 && <span key={'c' + bump.cart} className="hd-badge">{cartCount}</span>}
          </button>

          <div className="hd-desktop-only" style={{ display: 'flex', gap: 8 }}>
            {isAdmin ? (
              <>
                <button className="hd-pill" onClick={() => go('admin')}><IconDash size={16} />{t('nav_admin')}</button>
                <button className="hd-pill ghost" onClick={logout}><IconOut size={16} />{t('logout')}</button>
              </>
            ) : (
              <button className="hd-pill ghost" onClick={openLogin}><IconLock size={16} />{t('login')}</button>
            )}
          </div>

          <button className="hd-ib hd-burger" onClick={() => setOpen((v) => !v)} aria-label={t('menu')} aria-expanded={open}>
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div className={'hd-panel' + (open ? ' open' : '')} aria-hidden={!open}>
        {links.map(([p, k]) => (
          <button key={p} className={'hd-link' + (page === p ? ' on' : '')} onClick={() => go(p)}>{t(k)}</button>
        ))}
        <button className={'hd-link' + (page === 'favorites' ? ' on' : '')} onClick={() => go('favorites')}>{t('nav_favorites')}</button>
        {isAdmin && <button className={'hd-link' + (page === 'admin' ? ' on' : '')} onClick={() => go('admin')}>{t('nav_admin')}</button>}
        <div className="hd-panel-row">
          <LangSwitch t={t} lang={lang} setLang={setLang} langs={langs} />
          <button className="hd-ib" onClick={toggleTheme} aria-label={t('theme')}><ThemeIcon dark={dark} /></button>
        </div>
        <div className="hd-panel-row">
          {isAdmin ? (
            <button className="hd-pill ghost" onClick={() => { setOpen(false); logout(); }}><IconOut size={16} />{t('logout')}</button>
          ) : (
            <button className="hd-pill" onClick={() => { setOpen(false); openLogin(); }}><IconLock size={16} />{t('login')}</button>
          )}
        </div>
      </div>
    </header>
  );
}
