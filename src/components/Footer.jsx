import React, { useState } from 'react';

const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

export default function Footer({ t, navigate, showToast }) {
  const [email, setEmail] = useState('');

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setEmail('');
    showToast(t('footer_subscribed'));
  };

  return (
    <footer className="ft">
      <style>{`
.ft{background:var(--bg-secondary);border-top:1px solid var(--border);padding:clamp(48px,7vw,84px) 0 28px;margin-top:auto;transition:background-color .45s}
.ft-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.3fr;gap:clamp(28px,4vw,56px)}
.ft-brand b{font-family:var(--font-display);font-size:2.6rem;font-weight:700;display:block;line-height:1}
.ft-brand p{color:var(--text-muted);margin:14px 0 20px;max-width:34ch}
.ft-soc{display:flex;gap:10px}
.ft-soc a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--border);transition:transform .3s var(--ease),color .3s,border-color .3s}
.ft-soc a:hover{color:var(--accent);border-color:var(--accent);transform:translateY(-3px)}
.ft h4{font-family:var(--font-display);font-size:1.35rem;font-weight:600;margin-bottom:14px}
.ft ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;color:var(--text-muted);font-size:.94rem}
.ft ul button{color:inherit;text-align:left;transition:color .25s,transform .25s}
.ft ul button:hover{color:var(--accent);transform:translateX(4px)}
.ft-sub{display:flex;gap:8px;margin-top:6px}
.ft-sub input{flex:1;min-width:0}
.ft-bottom{margin-top:clamp(32px,5vw,56px);padding-top:22px;border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--text-muted);font-size:.86rem}
@media (max-width:960px){.ft-grid{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.ft-grid{grid-template-columns:1fr}}
`}</style>

      <div className="gm-container">
        <div className="ft-grid">
          <div className="ft-brand">
            <b>Garmer</b>
            <p>{t('footer_about')}</p>
            <div className="ft-soc">
              <a href="#/home" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                <Svg><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></Svg>
              </a>
              <a href="#/home" aria-label="Telegram" onClick={(e) => e.preventDefault()}>
                <Svg><path d="M21 4L3 11l6 2 2 6 3-4 5 3z" /><path d="M9 13l12-9" /></Svg>
              </a>
              <a href="#/home" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                <Svg><path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></Svg>
              </a>
            </div>
          </div>

          <div>
            <h4>{t('footer_nav')}</h4>
            <ul>
              <li><button onClick={() => navigate('home')}>{t('nav_home')}</button></li>
              <li><button onClick={() => navigate('catalog')}>{t('nav_catalog')}</button></li>
              <li><button onClick={() => navigate('about')}>{t('nav_about')}</button></li>
              <li><button onClick={() => navigate('favorites')}>{t('nav_favorites')}</button></li>
            </ul>
          </div>

          <div>
            <h4>{t('footer_contacts')}</h4>
            <ul>
              <li>{t('footer_address')}</li>
              <li>+998 71 200 00 00</li>
              <li>hello@garmer.uz</li>
              <li><strong style={{ color: 'var(--text-primary)' }}>{t('footer_hours')}:</strong> {t('footer_hours_value')}</li>
            </ul>
          </div>

          <div>
            <h4>{t('footer_subscribe')}</h4>
            <form className="ft-sub" onSubmit={subscribe}>
              <input className="gm-input" type="email" required placeholder={t('footer_subscribe_ph')} value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit" className="gm-btn gm-btn-primary" style={{ padding: '0 20px' }}>{t('footer_subscribe_btn')}</button>
            </form>
          </div>
        </div>

        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} Garmer. {t('footer_rights')}</span>
          <span>{t('brand_tagline')}</span>
        </div>
      </div>
    </footer>
  );
}
