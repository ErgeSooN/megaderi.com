// Blog.jsx — journal list + article detail
const { useEffect: useEB } = React;

function fmtDate(d, lang){
  try { return new Date(d).toLocaleDateString(lang==='tr'?'tr-TR':'en-GB', { day:'2-digit', month:'short', year:'numeric' }); }
  catch(e){ return d; }
}

function Cover({ post, label, ratio, className }){
  if (post.cover && post.cover.startsWith('data:')){
    return <div className={`ph ${className||''}`} style={{ aspectRatio: ratio, backgroundImage:`url(${post.cover})`, backgroundSize:'cover', backgroundPosition:'center' }}></div>;
  }
  return <Placeholder label={post.cover || label} ratio={ratio} className={className} />;
}

function Blog({ lang, go, posts }){
  const t = makeT(lang);
  useRevealObserver([lang, posts.length]);
  const featured = posts.find(p => p.featured) || posts[0];
  const rest = posts.filter(p => p !== featured);

  return (
    <main style={{ paddingTop:'150px' }}>
      <section>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:'48px', alignItems:'end', borderBottom:'1px solid var(--line)', paddingBottom:'48px' }} className="two-col">
            <div>
              <Kicker>{t('blog.eyebrow')}</Kicker>
              <h1 className="display" data-reveal style={{ margin:'22px 0 0', whiteSpace:'pre-line' }}>{t('blog.title')}</h1>
            </div>
            <p className="lead" data-reveal style={{ marginBottom:'8px' }}>{t('blog.lead')}</p>
          </div>
        </div>
      </section>

      {posts.length === 0 ? (
        <section style={{ paddingBlock:'18vh' }}><div className="wrap" style={{ textAlign:'center' }}>
          <p className="muted">{t('blog.empty')}</p>
          <button className="btn" style={{ marginTop:'24px' }} onClick={()=>go('admin')}>{t('nav.admin')} <Arrow /></button>
        </div></section>
      ) : (
      <>
        {/* featured */}
        <section style={{ paddingBlock:'7vh 10vh' }}>
          <div className="wrap">
            <a href="#" data-cursor onClick={(e)=>{e.preventDefault(); go('post:'+featured.id);}}
               data-reveal="fade" style={{ display:'grid', gridTemplateColumns:'1.1fr .9fr', gap:'clamp(28px,5vw,64px)', alignItems:'center' }} className="two-col pcard">
              <div className="pcard-media"><Cover post={featured} label="öne çıkan 16:9" ratio="16 / 11" className="gold-tint" /></div>
              <div>
                <div style={{ display:'flex', gap:'14px', alignItems:'center', marginBottom:'20px' }}>
                  <span className="tag">{t('blog.featured')}</span>
                  <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.14em' }}>{featured.cat[lang]} · {featured.read} {t('blog.min')}</span>
                </div>
                <h2 className="h-lg pname" style={{ margin:'0 0 18px' }}>{featured.title[lang]}</h2>
                <p className="lead">{featured.excerpt[lang]}</p>
                <div className="link-u" style={{ marginTop:'30px' }}>{t('cta.read')} <Arrow /></div>
              </div>
            </a>
          </div>
        </section>

        {/* recent grid */}
        <section style={{ paddingBottom:'6vh' }}>
          <div className="wrap">
            <Kicker style={{ marginBottom:'36px' }}>{t('blog.recent')}</Kicker>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'34px 28px' }} className="prod-grid-3">
              {rest.map((p,i) => (
                <a key={p.id} href="#" data-cursor data-reveal data-delay={String((i%3)+1)} className="pcard"
                   onClick={(e)=>{e.preventDefault(); go('post:'+p.id);}}>
                  <div className="pcard-media"><Cover post={p} label="kapak 16:10" ratio="16 / 10" /></div>
                  <div style={{ display:'flex', gap:'12px', alignItems:'center', margin:'18px 0 12px' }}>
                    <span className="tag">{p.cat[lang]}</span>
                    <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.12em' }}>{p.read} {t('blog.min')}</span>
                  </div>
                  <h3 className="pname" style={{ fontFamily:'var(--serif)', fontSize:'26px', lineHeight:1.12, margin:'0 0 10px' }}>{p.title[lang]}</h3>
                  <p className="muted" style={{ fontWeight:300, fontSize:'14px', margin:0, maxWidth:'40ch' }}>{p.excerpt[lang]}</p>
                  <div className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.14em', marginTop:'14px' }}>{fmtDate(p.date, lang)}</div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </>
      )}
    </main>
  );
}

/* article detail */
function BlogPost({ id, lang, go, posts }){
  const t = makeT(lang);
  const p = posts.find(x => x.id === id) || posts[0];
  useEB(() => { window.scrollTo(0,0); }, [id]);
  useRevealObserver([lang, id]);
  if (!p) return <main style={{ paddingTop:'200px' }}><div className="wrap"><p className="muted">—</p></div></main>;

  return (
    <main style={{ paddingTop:'130px' }}>
      <article>
        <div className="wrap" style={{ maxWidth:'860px' }}>
          <button className="link-u" onClick={()=>go('blog')} data-cursor style={{ marginBottom:'40px' }}><Arrow d="left" /> {t('cta.back')}</button>
          <div style={{ display:'flex', gap:'14px', alignItems:'center', marginBottom:'24px' }}>
            <span className="tag">{p.cat[lang]}</span>
            <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.14em' }}>{fmtDate(p.date, lang)} · {p.read} {t('blog.min')}</span>
          </div>
          <h1 className="h-xl" data-reveal style={{ margin:'0 0 28px' }}>{p.title[lang]}</h1>
          <p className="lead" data-reveal style={{ fontSize:'22px' }}>{p.excerpt[lang]}</p>
        </div>
        <div className="wrap" style={{ marginBlock:'48px' }}>
          <div data-reveal="fade"><Cover post={p} label="yazı görseli 16:9" ratio="16 / 9" className="gold-tint" /></div>
        </div>
        <div className="wrap" style={{ maxWidth:'720px' }}>
          <div data-reveal style={{ whiteSpace:'pre-line', fontSize:'19px', lineHeight:1.75, fontWeight:300, color:'var(--cream-dim)' }}>
            {p.body ? p.body[lang] : ''}
          </div>
          <div style={{ marginTop:'60px', paddingTop:'30px', borderTop:'1px solid var(--line)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'14px' }}>
            <span className="wordmark" style={{ fontSize:'24px' }}>megaderi<span className="dot">.</span></span>
            <button className="link-u" onClick={()=>go('blog')} data-cursor>{lang==='tr'?'Tüm yazılar':'All articles'} <Arrow /></button>
          </div>
        </div>
      </article>
    </main>
  );
}

Object.assign(window, { Blog, BlogPost, fmtDate, Cover });
