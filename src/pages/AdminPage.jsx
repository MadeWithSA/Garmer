import React, { useMemo, useRef, useState } from 'react';

const EMPTY = { img: '', name: '', category: 'cakes', price: '', desc: '' };

const Svg = ({ d, size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

// Читаем файл через FileReader (Base64) и сжимаем, чтобы не переполнить localStorage
function readImage(file, max = 900) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('read'));
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas');
        c.width = Math.round(im.width * k);
        c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      im.onerror = () => resolve(fr.result);
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

const mergeLoc = (orig, lang, val) => (orig && typeof orig === 'object' ? { ...orig, [lang]: val } : val);

function ProductForm({ t, categories, form, setForm, onSubmit, submitLabel }) {
  const fileRef = useRef(null);

  const onFile = async (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    try { setForm((s) => ({ ...s })); const data = await readImage(f); setForm((s) => ({ ...s, img: data })); } catch { /* ignore */ }
    e.target.value = '';
  };

  return (
    <form className="ad-form" onSubmit={onSubmit}>
      <div className="ad-field">
        <span>{t('field_image')}</span>
        <div className="ad-prev">
          {form.img ? <img src={form.img} alt="" /> : <em>Garmer</em>}
        </div>
        <input className="gm-input" placeholder={t('field_image_url')} value={form.img.startsWith('data:') ? '' : form.img}
          onChange={(e) => setForm({ ...form, img: e.target.value })} />
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
        <button type="button" className="gm-btn gm-btn-ghost sm" onClick={() => fileRef.current && fileRef.current.click()}>
          <Svg d="M12 16V4M7 9l5-5 5 5M4 20h16" /> {t('field_upload')}
        </button>
      </div>

      <label className="ad-field">
        <span>{t('field_name')}</span>
        <input className="gm-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>

      <div className="ad-two">
        <label className="ad-field">
          <span>{t('field_category')}</span>
          <select className="gm-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {categories.map((k) => <option key={k} value={k}>{t('cat_' + k)}</option>)}
          </select>
        </label>
        <label className="ad-field">
          <span>{t('field_price')}</span>
          <input className="gm-input" type="number" min="0" step="1000" inputMode="numeric" value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })} />
        </label>
      </div>

      <label className="ad-field">
        <span>{t('field_desc')}</span>
        <textarea className="gm-textarea" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
      </label>

      <button type="submit" className="gm-btn gm-btn-primary block">{submitLabel}</button>
    </form>
  );
}

export default function AdminPage(props) {
  const {
    t, lang, loc, fmt, products, categories, favCount, isAdmin, openLogin,
    addProduct, updateProduct, deleteProduct, resetProducts, showToast,
  } = props;

  const [form, setForm] = useState(EMPTY);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // { id, orig, form }

  const stats = useMemo(() => {
    const total = products.length;
    const avg = total ? products.reduce((s, p) => s + Number(p.price || 0), 0) / total : 0;
    return { total, avg, cats: new Set(products.map((p) => p.category)).size };
  }, [products]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? products.filter((p) => loc(p.name).toLowerCase().includes(q) || loc(p.desc).toLowerCase().includes(q) || t('cat_' + p.category).toLowerCase().includes(q)) : products;
  }, [products, query, loc, t]);

  const valid = (f) => f.img.trim() && f.name.trim() && f.desc.trim() && Number(f.price) > 0;

  const submitAdd = (e) => {
    e.preventDefault();
    if (!valid(form)) { showToast(t('admin_fill_all'), 'error'); return; }
    addProduct({ img: form.img.trim(), name: form.name.trim(), category: form.category, price: Number(form.price), desc: form.desc.trim() });
    setForm(EMPTY);
  };

  const startEdit = (p) => setEditing({
    id: p.id, orig: p,
    form: { img: p.img, name: loc(p.name), category: p.category, price: String(p.price), desc: loc(p.desc) },
  });

  const submitEdit = (e) => {
    e.preventDefault();
    const f = editing.form;
    if (!valid(f)) { showToast(t('admin_fill_all'), 'error'); return; }
    updateProduct(editing.id, {
      img: f.img.trim(), category: f.category, price: Number(f.price),
      name: mergeLoc(editing.orig.name, lang, f.name.trim()),
      desc: mergeLoc(editing.orig.desc, lang, f.desc.trim()),
    });
    setEditing(null);
  };

  const askDelete = (p) => { if (window.confirm(`${t('admin_confirm_delete')}\n${loc(p.name)}`)) deleteProduct(p.id); };
  const askReset = () => { if (window.confirm(t('admin_reset_confirm'))) resetProducts(); };

  /* ---- заглушка для не-админа ---- */
  if (!isAdmin) {
    return (
      <div className="gm-container" style={{ padding: '90px 16px 140px', textAlign: 'center' }}>
        <style>{`.ad-deny{max-width:460px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:16px}
.ad-deny-ic{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent);animation:scaleIn .6s var(--ease) both}`}</style>
        <div className="ad-deny">
          <div className="ad-deny-ic"><Svg d="M6 11h12v9H6zM8 11V8a4 4 0 018 0v3" size={32} /></div>
          <h1 className="gm-title" style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>{t('access_denied')}</h1>
          <p className="gm-muted">{t('access_denied_text')}</p>
          <button className="gm-btn gm-btn-primary" onClick={openLogin}>{t('login')}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="ad">
      <style>{`
.ad-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;padding:clamp(40px,6vw,72px) 0 28px}
.ad-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:28px}
.ad-kpi{padding:22px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--card-bg);transition:transform .35s var(--ease),box-shadow .35s,background-color .45s}
.ad-kpi:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.ad-kpi b{display:block;font-family:var(--font-display);font-size:clamp(1.9rem,3vw,2.5rem);font-weight:600;color:var(--accent);line-height:1.1}
.ad-kpi span{color:var(--text-muted);font-size:.88rem}
.ad-cols{display:grid;grid-template-columns:380px 1fr;gap:24px;align-items:start;padding-bottom:clamp(56px,8vw,100px)}
.ad-box{border:1px solid var(--border);border-radius:var(--r-md);background:var(--card-bg);padding:24px;transition:background-color .45s}
.ad-box h2{font-family:var(--font-display);font-size:1.7rem;font-weight:600;margin-bottom:16px}
.ad-form{display:flex;flex-direction:column;gap:14px}
.ad-field{display:flex;flex-direction:column;gap:6px;font-size:.86rem;font-weight:600;align-items:stretch}
.ad-field .gm-btn{align-self:flex-start}
.ad-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ad-prev{aspect-ratio:16/10;border-radius:var(--r-sm);overflow:hidden;background:var(--bg-secondary);display:grid;place-items:center;border:1px dashed var(--border)}
.ad-prev img{width:100%;height:100%;object-fit:cover}
.ad-prev em{font-family:var(--font-display);font-size:1.6rem;color:var(--accent);font-style:normal}
.ad-sticky{position:sticky;top:calc(var(--header-h) + 16px)}
.ad-listhead{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.ad-listhead h2{margin:0}
.ad-listhead .gm-input{max-width:260px;border-radius:var(--r-pill)}
.ad-row{display:grid;grid-template-columns:64px 1fr 120px 130px 84px;gap:14px;align-items:center;padding:12px 0;border-top:1px solid var(--border);animation:fadeInUp .4s var(--ease) both}
.ad-row.th{border-top:0;color:var(--text-muted);font-size:.78rem;font-weight:700;padding:4px 0 10px}
.ad-thumb{width:64px;height:64px;border-radius:var(--r-sm);object-fit:cover;background:var(--bg-secondary)}
.ad-name{min-width:0}
.ad-name strong{display:block;font-family:var(--font-display);font-size:1.2rem;font-weight:600;line-height:1.2}
.ad-name p{color:var(--text-muted);font-size:.82rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ad-price{font-weight:700;white-space:nowrap}
.ad-acts{display:flex;gap:6px;justify-content:flex-end}
.ad-acts button{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--border);transition:color .25s,border-color .25s,transform .25s var(--ease)}
.ad-acts button:hover{color:var(--accent);border-color:var(--accent);transform:translateY(-2px)}
.ad-acts button.del:hover{color:#D6453D;border-color:#D6453D}
.ad-empty{padding:40px 0;text-align:center;color:var(--text-muted)}
.ad-modal{max-width:520px;padding:30px 28px}
.ad-modal h2{font-family:var(--font-display);font-size:1.9rem;font-weight:600;margin-bottom:16px}
@media (max-width:1100px){.ad-cols{grid-template-columns:1fr}.ad-sticky{position:static}.ad-kpis{grid-template-columns:1fr 1fr}}
@media (max-width:700px){
  .ad-row.th{display:none}
  .ad-row{grid-template-columns:64px 1fr auto;grid-template-areas:"a b e" "a c e" "a d e"}
  .ad-row>:nth-child(1){grid-area:a}.ad-row>:nth-child(2){grid-area:b}.ad-row>:nth-child(3){grid-area:c}.ad-row>:nth-child(4){grid-area:d}.ad-row>:nth-child(5){grid-area:e}
  .ad-acts{flex-direction:column}
}
`}</style>

      <div className="gm-container">
        <div className="ad-head">
          <h1 className="gm-title">{t('admin_title')}</h1>
          <button className="gm-btn gm-btn-ghost sm" onClick={askReset}>
            <Svg d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8M3 3v5h5" /> {t('admin_reset')}
          </button>
        </div>

        <div className="ad-kpis">
          <div className="ad-kpi"><b>{stats.total}</b><span>{t('kpi_total')}</span></div>
          <div className="ad-kpi"><b>{fmt(stats.avg)}</b><span>{t('kpi_avg')}</span></div>
          <div className="ad-kpi"><b>{stats.cats}</b><span>{t('kpi_categories')}</span></div>
          <div className="ad-kpi"><b>{favCount}</b><span>{t('kpi_favs')}</span></div>
        </div>

        <div className="ad-cols">
          <div className="ad-box ad-sticky">
            <h2>{t('admin_add_title')}</h2>
            <ProductForm t={t} categories={categories} form={form} setForm={setForm} onSubmit={submitAdd} submitLabel={t('admin_add_btn')} />
          </div>

          <div className="ad-box">
            <div className="ad-listhead">
              <h2>{t('admin_list_title')} ({list.length})</h2>
              <input className="gm-input" type="search" placeholder={t('admin_search')} value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>

            <div className="ad-row th">
              <span>{t('col_photo')}</span><span>{t('col_name')}</span><span>{t('col_category')}</span><span>{t('col_price')}</span><span style={{ textAlign: 'right' }}>{t('col_actions')}</span>
            </div>

            {list.length === 0 && <div className="ad-empty">{t('no_results')}</div>}
            {list.map((p) => (
              <div key={p.id} className="ad-row">
                <img className="ad-thumb" src={p.img} alt="" loading="lazy" />
                <div className="ad-name"><strong>{loc(p.name)}</strong><p>{loc(p.desc)}</p></div>
                <span className="gm-chip" style={{ justifySelf: 'start' }}>{t('cat_' + p.category)}</span>
                <span className="ad-price">{fmt(p.price)}</span>
                <div className="ad-acts">
                  <button onClick={() => startEdit(p)} aria-label={t('edit')} title={t('edit')}><Svg d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" /></button>
                  <button className="del" onClick={() => askDelete(p)} aria-label={t('delete')} title={t('delete')}><Svg d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editing && (
        <div className="gm-backdrop" onClick={() => setEditing(null)}>
          <div className="gm-modal ad-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="gm-x" onClick={() => setEditing(null)} aria-label={t('close')}><Svg d="M6 6l12 12M18 6L6 18" size={18} /></button>
            <h2>{t('admin_edit_title')}</h2>
            <ProductForm
              t={t} categories={categories}
              form={editing.form}
              setForm={(v) => setEditing((s) => ({ ...s, form: typeof v === 'function' ? v(s.form) : v }))}
              onSubmit={submitEdit}
              submitLabel={t('admin_save_btn')}
            />
          </div>
        </div>
      )}
    </div>
  );
}
