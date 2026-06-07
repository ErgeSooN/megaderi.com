// App.jsx — router, stores, custom cursor, tweaks
const { useState: useSApp, useEffect: useEApp, useRef: useRApp } = React;

const LANG_KEY = 'megaderi_lang';
const POSTS_KEY = 'megaderi_posts';
const PAGE_KEY = 'megaderi_page';

const ACCENTS = {
  champagne: { label:'Şampanya',  gold:'oklch(0.815 0.090 84)',  soft:'oklch(0.875 0.060 84)',  deep:'oklch(0.680 0.092 72)' },
  antique:   { label:'Antik Altın', gold:'oklch(0.790 0.100 76)', soft:'oklch(0.850 0.070 76)',  deep:'oklch(0.650 0.100 66)' },
  bronze:    { label:'Bronz',     gold:'oklch(0.730 0.078 58)',  soft:'oklch(0.800 0.060 58)',  deep:'oklch(0.600 0.080 50)' },
  olive:     { label:'Zeytin',    gold:'oklch(0.800 0.085 112)', soft:'oklch(0.860 0.060 112)', deep:'oklch(0.660 0.085 118)' },
};
const SERIFS = {
  'Bodoni Moda':       "'Bodoni Moda', serif",
  'Cormorant Garamond':"'Cormorant Garamond', serif",
  'Marcellus':         "'Marcellus', serif",
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "champagne",
  "serif": "Bodoni Moda",
  "motion": true,
  "grain": true
}/*EDITMODE-END*/;

/* ---------------- app ---------------- */
function App(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLangRaw] = useSApp(() => localStorage.getItem(LANG_KEY) || 'tr');
  const [page, setPage] = useSApp(() => localStorage.getItem(PAGE_KEY) || 'home');
  const [posts, setPostsRaw] = useSApp(() => {
    try { const s = localStorage.getItem(POSTS_KEY); if (s) return JSON.parse(s); } catch(e){}
    return SEED_POSTS;
  });

  const setLang = (l) => { setLangRaw(l); localStorage.setItem(LANG_KEY, l); };
  const setPosts = (fn) => setPostsRaw(prev => {
    const next = typeof fn === 'function' ? fn(prev) : fn;
    try { localStorage.setItem(POSTS_KEY, JSON.stringify(next)); } catch(e){}
    return next;
  });

  const go = (key) => {
    setPage(key);
    localStorage.setItem(PAGE_KEY, key);
    try { if (key === 'admin') history.replaceState(null, '', '#yonetim'); else if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch(e){}
    if (!key.startsWith('product:') && !key.startsWith('post:')) window.scrollTo({ top:0, behavior:'instant' in window ? 'instant':'auto' });
    else window.scrollTo(0,0);
  };

  // Admin is reached only via a private link: index.html#yonetim
  useEApp(() => {
    const fromHash = () => {
      const h = (location.hash || '').replace('#', '').toLowerCase();
      if (h === 'yonetim' || h === 'admin'){ setPage('admin'); localStorage.setItem(PAGE_KEY, 'admin'); }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  // apply tweaks → CSS vars
  useEApp(() => {
    const root = document.documentElement.style;
    const a = ACCENTS[t.accent] || ACCENTS.champagne;
    root.setProperty('--gold', a.gold);
    root.setProperty('--gold-soft', a.soft);
    root.setProperty('--gold-deep', a.deep);
    root.setProperty('--serif', SERIFS[t.serif] || SERIFS['Bodoni Moda']);
  }, [t.accent, t.serif]);

  // motion gate + smoothness probe.
  // Reveal correctness never depends on the animation clock: .in sets final
  // state instantly. The probe only ADDS .can-animate (smooth transitions)
  // when the browser is actually advancing CSS animations.
  useEApp(() => {
    const root = document.documentElement;
    root.classList.remove('can-animate');
    if (!t.motion){ root.classList.remove('reveals-on'); return; }
    root.classList.add('reveals-on');
    const probe = document.createElement('div');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:fixed;left:-9999px;width:1px;height:1px;opacity:0;animation:pageIn 8s linear';
    document.body.appendChild(probe);
    const id = setTimeout(() => {
      let ct = 0;
      try { const a = probe.getAnimations && probe.getAnimations()[0]; ct = a ? Number(a.currentTime) || 0 : 0; } catch(e){}
      if (ct >= 1) root.classList.add('can-animate');   // animations live → smooth reveals
      probe.remove();
    }, 360);
    return () => { clearTimeout(id); probe.remove(); root.classList.remove('can-animate'); };
  }, [t.motion]);

  const anim = t.motion;
  const baseKey = page.split(':')[0];

  let view;
  if (page.startsWith('product:')) view = <ProductDetail id={page.slice(8)} lang={lang} go={go} />;
  else if (page.startsWith('post:')) view = <BlogPost id={page.slice(5)} lang={lang} go={go} posts={posts} />;
  else if (page==='about') view = <About lang={lang} go={go} />;
  else if (page==='products') view = <Products lang={lang} go={go} />;
  else if (page==='blog') view = <Blog lang={lang} go={go} posts={posts} />;
  else if (page==='contact') view = <Contact lang={lang} go={go} />;
  else if (page==='admin') view = <Admin posts={posts} setPosts={setPosts} go={go} />;
  else view = <Home lang={lang} go={go} anim={anim} />;

  const isAdmin = page==='admin';

  return (
    <>
      {t.grain && <><div className="vignette"></div><div className="grain"></div></>}
      <Header lang={lang} setLang={setLang} page={baseKey} go={go} />

      <div key={page} className={anim ? 'page-enter' : ''}>
        {view}
      </div>

      {!isAdmin && <Footer lang={lang} go={go} />}

      {/* progress bar */}
      <ScrollBar />

      <TweaksPanel>
        <TweakSection label="Atmosfer" />
        <TweakSelect label="Altın aksan" value={t.accent}
          options={Object.entries(ACCENTS).map(([k,v])=>({ value:k, label:v.label }))}
          onChange={v=>setTweak('accent', v)} />
        <TweakSelect label="Başlık fontu" value={t.serif}
          options={Object.keys(SERIFS)} onChange={v=>setTweak('serif', v)} />
        <TweakSection label="Hareket" />
        <TweakToggle label="Animasyon & parallax" value={t.motion} onChange={v=>setTweak('motion', v)} />
        <TweakToggle label="Film grain dokusu" value={t.grain} onChange={v=>setTweak('grain', v)} />
      </TweaksPanel>
    </>
  );
}

function ScrollBar(){
  const ref = useRApp(null);
  useEApp(() => {
    const on = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    on(); window.addEventListener('scroll', on, { passive:true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div style={{ position:'fixed', top:0, left:0, right:0, height:'2px', zIndex:300, transformOrigin:'left', transform:'scaleX(0)', background:'var(--gold)' }} ref={ref}></div>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
