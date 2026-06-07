// Header.jsx — fixed top nav, language switch, mobile menu
const { useState: useStateH, useEffect: useEffectH } = React;

function Header({ lang, setLang, page, go }){
  const t = makeT(lang);
  const [scrolled, setScrolled] = useStateH(false);
  const [open, setOpen] = useStateH(false);
  const links = ['home','about','products','blog','contact'];

  useEffectH(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive:true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffectH(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const nav = (k) => { go(k); setOpen(false); };

  return (
    <>
      <header className={`site-head ${scrolled ? 'scrolled':''}`}>
        <a href="#" onClick={(e)=>{e.preventDefault(); nav('home');}} className="wordmark" style={{ fontSize:'26px', zIndex:2 }} data-cursor>
          megaderi<span className="dot">.</span>
        </a>

        <nav className="nav-center" style={{ position:'absolute', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'38px' }}>
          {links.map(k => (
            <a key={k} href="#" onClick={(e)=>{e.preventDefault(); nav(k);}} data-cursor
               className={`nav-link ${page===k ? 'active':''}`}>{t('nav.'+k)}</a>
          ))}
        </nav>

        <div style={{ display:'flex', alignItems:'center', gap:'18px', zIndex:2 }}>
          <div className="lang-sw" role="group" aria-label="language">
            <button className={lang==='tr'?'on':''} onClick={()=>setLang('tr')} data-cursor>TR</button>
            <button className={lang==='en'?'on':''} onClick={()=>setLang('en')} data-cursor>EN</button>
          </div>
          <button className="menu-btn" aria-label="menu" onClick={()=>setOpen(o=>!o)}>
            <span style={open?{ transform:'translateY(6.5px) rotate(45deg)' }:{}}></span>
            <span style={open?{ transform:'translateY(-6.5px) rotate(-45deg)' }:{}}></span>
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'open':''}`}>
        <div className="kicker" style={{ marginBottom:'40px' }}>{t('hero.eyebrow')}</div>
        <nav style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
          {links.map((k,i) => (
            <a key={k} href="#" onClick={(e)=>{e.preventDefault(); nav(k);}}
               style={{ fontFamily:'var(--serif)', fontSize:'clamp(40px,11vw,72px)', lineHeight:1.05, color: page===k?'var(--gold)':'var(--cream)' }}>
              <span className="indexnum" style={{ fontSize:'.32em', verticalAlign:'super', marginRight:'14px' }}>0{i+1}</span>
              {t('nav.'+k)}
            </a>
          ))}
        </nav>
        <div style={{ marginTop:'48px', display:'flex', gap:'24px' }}>
          {['Instagram','Pinterest','LinkedIn'].map(s=>(<span key={s} className="link-u" style={{ fontSize:'11px' }}>{s}</span>))}
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Header });
