// Admin.jsx — lightweight bilingual blog CMS (CRUD + image upload, localStorage)
const { useState: useSA, useRef: useRA } = React;

const ADM_KEY = 'megaderi_admin_auth';
const DEMO_PW = 'megaderi';

function emptyPost(){
  return {
    id: 'b' + Date.now(),
    cover: '', featured: false, read: 5, date: new Date().toISOString().slice(0,10),
    cat: { tr:'Bakım', en:'Care' },
    title: { tr:'', en:'' }, excerpt: { tr:'', en:'' }, body: { tr:'', en:'' },
  };
}

/* ---- login gate ---- */
function Login({ onOk }){
  const [pw, setPw] = useSA('');
  const [err, setErr] = useSA(false);
  const submit = (e) => { e.preventDefault(); if (pw === DEMO_PW){ sessionStorage.setItem(ADM_KEY,'1'); onOk(); } else setErr(true); };
  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px' }}>
      <form onSubmit={submit} style={{ width:'100%', maxWidth:'380px', textAlign:'center' }}>
        <div className="wordmark" style={{ display:'block', fontSize:'34px', marginBottom:'10px' }}>megaderi<span className="dot">.</span></div>
        <div className="kicker no-rule" style={{ display:'flex', justifyContent:'center', marginBottom:'40px' }}>Yönetim · Admin</div>
        <label className="adm-label" style={{ textAlign:'left' }}>Parola</label>
        <input className="adm-input" type="password" value={pw} autoFocus
               onChange={e=>{ setPw(e.target.value); setErr(false); }} placeholder="••••••••"
               style={ err?{ borderColor:'var(--gold-deep)' }:{} } />
        {err && <div style={{ color:'var(--gold-deep)', fontFamily:'var(--mono)', fontSize:'11px', marginTop:'10px', letterSpacing:'.06em' }}>Hatalı parola</div>}
        <button className="btn solid" style={{ width:'100%', justifyContent:'center', marginTop:'24px' }}>Giriş <Arrow /></button>
      </form>
    </div>
  );
}

/* ---- editor ---- */
function Editor({ post, onSave, onCancel, onDelete, isNew }){
  const [p, setP] = useSA(() => JSON.parse(JSON.stringify(post)));
  const [tab, setTab] = useSA('tr');
  const fileRef = useRA(null);
  const set = (path, v) => setP(s => {
    const n = JSON.parse(JSON.stringify(s));
    if (path.includes('.')){ const [a,b]=path.split('.'); n[a][b]=v; } else n[path]=v;
    return n;
  });
  const pickImage = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = () => set('cover', r.result);
    r.readAsDataURL(file);
  };
  const valid = p.title.tr.trim() || p.title.en.trim();

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'30px', flexWrap:'wrap', gap:'14px' }}>
        <button className="link-u" onClick={onCancel} data-cursor><Arrow d="left" /> Listeye dön</button>
        <div style={{ display:'flex', gap:'10px' }}>
          {!isNew && <button className="btn" onClick={()=>onDelete(p.id)} data-cursor style={{ borderColor:'var(--line)', color:'var(--cream-dim)' }}>Sil</button>}
          <button className="btn solid" onClick={()=>valid && onSave(p)} data-cursor style={ valid?{}:{ opacity:.4, pointerEvents:'none' } }>Kaydet <Arrow /></button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:'40px' }} className="two-col">
        {/* main fields */}
        <div>
          <div style={{ display:'flex', gap:'8px', marginBottom:'24px' }}>
            <button className={`adm-tab ${tab==='tr'?'on':''}`} onClick={()=>setTab('tr')} data-cursor>Türkçe</button>
            <button className={`adm-tab ${tab==='en'?'on':''}`} onClick={()=>setTab('en')} data-cursor>English</button>
          </div>
          <div style={{ marginBottom:'22px' }}>
            <label className="adm-label">Başlık · Title ({tab.toUpperCase()})</label>
            <input className="adm-input" value={p.title[tab]} onChange={e=>set('title.'+tab, e.target.value)} placeholder={tab==='tr'?'Yazı başlığı':'Article title'} />
          </div>
          <div style={{ marginBottom:'22px' }}>
            <label className="adm-label">Özet · Excerpt ({tab.toUpperCase()})</label>
            <textarea className="adm-input" rows="2" value={p.excerpt[tab]} onChange={e=>set('excerpt.'+tab, e.target.value)} style={{ resize:'vertical' }} />
          </div>
          <div>
            <label className="adm-label">İçerik · Body ({tab.toUpperCase()})</label>
            <textarea className="adm-input" rows="10" value={p.body[tab]} onChange={e=>set('body.'+tab, e.target.value)} style={{ resize:'vertical', fontFamily:'var(--sans)', lineHeight:1.6 }} />
          </div>
        </div>

        {/* meta sidebar */}
        <div>
          <label className="adm-label">Kapak görseli · Cover</label>
          <div style={{ position:'relative', marginBottom:'14px' }}>
            {p.cover && p.cover.startsWith('data:')
              ? <div style={{ aspectRatio:'16/10', backgroundImage:`url(${p.cover})`, backgroundSize:'cover', backgroundPosition:'center', border:'1px solid var(--line)' }}></div>
              : <Placeholder label={p.cover || 'görsel yok'} ratio="16 / 10" />}
          </div>
          <div style={{ display:'flex', gap:'8px', marginBottom:'8px' }}>
            <button className="adm-tab" onClick={()=>fileRef.current.click()} data-cursor>↑ Görsel Yükle</button>
            {p.cover && <button className="adm-tab" onClick={()=>set('cover','')} data-cursor>Kaldır</button>}
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={pickImage} style={{ display:'none' }} />
          <p className="faint" style={{ fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.08em', margin:'0 0 26px' }}>Görsel yüklenmezse placeholder metni kullanılır.</p>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'18px' }}>
            <div><label className="adm-label">Kategori TR</label><input className="adm-input" value={p.cat.tr} onChange={e=>set('cat.tr', e.target.value)} /></div>
            <div><label className="adm-label">Category EN</label><input className="adm-input" value={p.cat.en} onChange={e=>set('cat.en', e.target.value)} /></div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'22px' }}>
            <div><label className="adm-label">Tarih · Date</label><input className="adm-input" type="date" value={p.date} onChange={e=>set('date', e.target.value)} style={{ colorScheme:'dark' }} /></div>
            <div><label className="adm-label">Okuma (dk)</label><input className="adm-input" type="number" min="1" value={p.read} onChange={e=>set('read', parseInt(e.target.value)||1)} /></div>
          </div>
          <label style={{ display:'flex', alignItems:'center', gap:'12px', cursor:'pointer' }} data-cursor>
            <span onClick={()=>set('featured', !p.featured)} style={{ width:'42px', height:'24px', borderRadius:'12px', background: p.featured?'var(--gold)':'var(--ink-3)', position:'relative', transition:'background .3s', flexShrink:0 }}>
              <span style={{ position:'absolute', top:'3px', left: p.featured?'21px':'3px', width:'18px', height:'18px', borderRadius:'50%', background: p.featured?'var(--ink)':'var(--cream-dim)', transition:'left .3s' }}></span>
            </span>
            <span style={{ fontWeight:300 }}>Öne çıkan yazı · Featured</span>
          </label>
        </div>
      </div>
    </div>
  );
}

/* ---- admin shell ---- */
function Admin({ posts, setPosts, go }){
  const [auth, setAuth] = useSA(() => sessionStorage.getItem(ADM_KEY)==='1');
  const [editing, setEditing] = useSA(null); // post obj or null
  const [isNew, setIsNew] = useSA(false);

  if (!auth) return <main><Login onOk={()=>setAuth(true)} /></main>;

  const save = (p) => {
    setPosts(prev => {
      const exists = prev.some(x => x.id === p.id);
      let next;
      if (exists) next = prev.map(x => x.id===p.id ? p : x);
      else next = [p, ...prev];
      if (p.featured) next = next.map(x => x.id===p.id ? x : { ...x, featured:false });
      return next;
    });
    setEditing(null); setIsNew(false);
  };
  const del = (id) => {
    if (!confirm('Bu yazıyı silmek istediğinize emin misiniz?')) return;
    setPosts(prev => prev.filter(x => x.id !== id));
    setEditing(null);
  };
  const logout = () => { sessionStorage.removeItem(ADM_KEY); setAuth(false); };

  return (
    <main style={{ paddingTop:'110px', minHeight:'100vh' }}>
      <section>
        <div className="wrap">
          {/* top bar */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:'24px', borderBottom:'1px solid var(--line)', flexWrap:'wrap', gap:'14px' }}>
            <div>
              <div className="kicker no-rule" style={{ marginBottom:'6px' }}>Blog Yönetimi · CMS</div>
              <h1 style={{ fontFamily:'var(--serif)', fontSize:'34px', margin:0 }}>İçerik Paneli</h1>
            </div>
            <div style={{ display:'flex', gap:'12px', alignItems:'center' }}>
              <button className="link-u" onClick={()=>go('blog')} data-cursor style={{ fontSize:'11px' }}>Siteyi gör <Arrow d="ne" /></button>
              <button className="adm-tab" onClick={logout} data-cursor>Çıkış</button>
            </div>
          </div>

          {editing ? (
            <div style={{ paddingTop:'34px' }}>
              <Editor post={editing} isNew={isNew} onSave={save} onCancel={()=>setEditing(null)} onDelete={del} />
            </div>
          ) : (
            <div style={{ paddingTop:'30px' }}>
              {/* metrics + new */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'28px', flexWrap:'wrap', gap:'16px' }}>
                <div style={{ display:'flex', gap:'40px' }}>
                  <div><div className="indexnum" style={{ fontFamily:'var(--serif)', fontSize:'40px' }}>{posts.length}</div><div className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase' }}>Toplam yazı</div></div>
                  <div><div className="indexnum" style={{ fontFamily:'var(--serif)', fontSize:'40px' }}>{posts.filter(p=>p.featured).length}</div><div className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase' }}>Öne çıkan</div></div>
                </div>
                <button className="btn solid" onClick={()=>{ setEditing(emptyPost()); setIsNew(true); }} data-cursor>+ Yeni Yazı</button>
              </div>

              {/* table */}
              <div style={{ border:'1px solid var(--line)' }}>
                <div style={{ display:'grid', gridTemplateColumns:'70px 1fr 130px 100px 90px 120px', gap:'14px', padding:'14px 18px', borderBottom:'1px solid var(--line)', background:'var(--ink-1)' }} className="adm-head">
                  {['Kapak','Başlık','Kategori','Tarih','Durum','İşlem'].map(h => <span key={h} className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase' }}>{h}</span>)}
                </div>
                {posts.length===0 && <div style={{ padding:'50px', textAlign:'center' }} className="muted">Henüz yazı yok. “Yeni Yazı” ile başla.</div>}
                {posts.map(p => (
                  <div key={p.id} className="adm-row" style={{ display:'grid', gridTemplateColumns:'70px 1fr 130px 100px 90px 120px', gap:'14px', padding:'14px 18px', borderBottom:'1px solid var(--line)', alignItems:'center' }}>
                    <div style={{ width:'54px', height:'40px', border:'1px solid var(--line)', backgroundImage: p.cover&&p.cover.startsWith('data:')?`url(${p.cover})`:'none', backgroundSize:'cover', backgroundPosition:'center', background: p.cover&&p.cover.startsWith('data:')?undefined:'var(--ink-2)' }}></div>
                    <div style={{ minWidth:0 }}><div style={{ fontWeight:400, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.title.tr || p.title.en || '(başlıksız)'}</div><div className="faint" style={{ fontSize:'12px' }}>{p.read} dk · {p.title.en?'TR/EN':'TR'}</div></div>
                    <span className="tag" style={{ justifySelf:'start' }}>{p.cat.tr}</span>
                    <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px' }}>{p.date}</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.1em', color: p.featured?'var(--gold)':'var(--cream-faint)' }}>{p.featured?'◆ ÖNE':'YAYINDA'}</span>
                    <div style={{ display:'flex', gap:'14px' }}>
                      <button className="link-u" onClick={()=>{ setEditing(p); setIsNew(false); }} data-cursor style={{ fontSize:'10px' }}>Düzenle</button>
                      <button onClick={()=>del(p.id)} data-cursor style={{ background:'none', border:0, color:'var(--cream-faint)', fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase', padding:0 }}>Sil</button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', marginTop:'18px', letterSpacing:'.06em' }}>Değişiklikler tarayıcınızda (localStorage) saklanır — gerçek sunucu/veritabanı için aşağıdaki teknik nota bakın.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { Admin });
