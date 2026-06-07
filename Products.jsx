// Products.jsx — collection grid + product detail
const { useState: useSP, useEffect: useEP } = React;

/* shared card (used on Home + Products) */
function ProductCard({ p, lang, onClick, index }){
  const cat = lang==='tr' ? p.cat : p.cat_en;
  return (
    <a href="#" className="pcard" data-cursor onClick={(e)=>{ e.preventDefault(); onClick && onClick(); }}>
      <div className="pcard-media">
        <Placeholder label={`kemer · ${p.id}`} ratio="3 / 4" />
        <div className="pcard-buckle">
          <span className="tag">{lang==='tr'?'İncele':'View'} →</span>
        </div>
        <span className="tag" style={{ position:'absolute', top:'14px', left:'14px', background:'color-mix(in oklch, var(--ink) 60%, transparent)' }}>{cat}</span>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginTop:'18px', gap:'12px' }}>
        <h3 className="pname h-md" style={{ fontSize:'24px', margin:0 }}>{p.name[lang]}</h3>
        <span className="indexnum" style={{ fontFamily:'var(--mono)', fontSize:'14px', letterSpacing:'.05em' }}>{p.price}</span>
      </div>
      <p className="muted" style={{ fontWeight:300, fontSize:'14px', margin:'8px 0 0', maxWidth:'34ch' }}>{p.desc[lang]}</p>
    </a>
  );
}

function Products({ lang, go }){
  const t = makeT(lang);
  const [filter, setFilter] = useSP(0);
  const filters = t('products.filters');
  const filtersTr = STR.products.filters.tr;
  useRevealObserver([lang, filter]);

  const active = filtersTr[filter];
  const list = filter===0 ? PRODUCTS : PRODUCTS.filter(p => p.cat === active);

  return (
    <main style={{ paddingTop:'150px' }}>
      <section>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:'40px', alignItems:'end', borderBottom:'1px solid var(--line)', paddingBottom:'48px' }} className="two-col">
            <div>
              <Kicker>{t('products.eyebrow')}</Kicker>
              <h1 className="h-xl" data-reveal style={{ margin:'22px 0 0' }}>{t('products.title')}</h1>
            </div>
            <p className="lead" data-reveal style={{ maxWidth:'40ch', marginBottom:'6px' }}>{t('products.lead')}</p>
          </div>

          {/* filters */}
          <div style={{ display:'flex', gap:'10px', flexWrap:'wrap', marginTop:'34px' }}>
            {filters.map((f,i) => (
              <button key={i} data-cursor onClick={()=>setFilter(i)}
                style={{
                  fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase',
                  padding:'9px 16px', border:'1px solid', borderColor: filter===i?'var(--gold)':'var(--line)',
                  background: filter===i?'var(--gold)':'transparent', color: filter===i?'var(--ink)':'var(--cream-dim)',
                  transition:'all .35s var(--ease)' }}>
                {f} <span style={{ opacity:.6 }}>{i===0?PRODUCTS.length:PRODUCTS.filter(p=>p.cat===filtersTr[i]).length}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingBlock:'56px 4vh' }}>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'28px 26px' }} className="prod-grid-3">
            {list.map((p,i) => (
              <div key={p.id} data-reveal data-delay={String((i%3)+1)}>
                <ProductCard p={p} lang={lang} onClick={()=>go('product:'+p.id)} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* bespoke band */}
      <section style={{ paddingBlock:'10vh' }}>
        <div className="wrap" style={{ textAlign:'center' }}>
          <div data-reveal>
            <Kicker className="no-rule" style={{ justifyContent:'center' }}>{lang==='tr'?'Ölçüye Özel':'Made to Measure'}</Kicker>
          </div>
          <h2 className="h-lg serif-it" data-reveal style={{ maxWidth:'20ch', margin:'24px auto 30px' }}>
            {lang==='tr'?'Aradığınız kemer burada yoksa, onu birlikte tasarlayalım.':'If the belt you seek isn’t here, let’s design it together.'}
          </h2>
          <button className="btn solid" data-reveal onClick={()=>go('contact')} data-cursor>{t('products.enquire')} <Arrow /></button>
        </div>
      </section>
    </main>
  );
}

/* ===== Product detail ===== */
function ProductDetail({ id, lang, go }){
  const t = makeT(lang);
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  useEP(() => { window.scrollTo(0,0); }, [id]);
  useRevealObserver([lang, id]);
  const idx = PRODUCTS.findIndex(x=>x.id===p.id);
  const next = PRODUCTS[(idx+1)%PRODUCTS.length];

  const specs = [
    [lang==='tr'?'Deri':'Leather', p.leather[lang]],
    [lang==='tr'?'Toka':'Buckle', p.buckle[lang]],
    [lang==='tr'?'Genişlik':'Width', p.width],
    [lang==='tr'?'Kategori':'Category', lang==='tr'?p.cat:p.cat_en],
    [lang==='tr'?'Üretim':'Production', lang==='tr'?'El yapımı · İzmir':'Handmade · İzmir'],
  ];

  return (
    <main style={{ paddingTop:'130px' }}>
      <section>
        <div className="wrap">
          <button className="link-u" onClick={()=>go('products')} data-cursor style={{ marginBottom:'40px' }}><Arrow d="left" /> {t('cta.back')}</button>
          <div style={{ display:'grid', gridTemplateColumns:'1.05fr 1fr', gap:'clamp(30px,5vw,72px)' }} className="two-col">
            {/* gallery */}
            <div data-reveal="left">
              <Placeholder label={`kemer · ${p.id} · 3:4`} ratio="3 / 4" className="gold-tint" />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'14px', marginTop:'14px' }}>
                <Placeholder label="toka" ratio="1/1" />
                <Placeholder label="dikiş" ratio="1/1" />
                <Placeholder label="kenar" ratio="1/1" />
              </div>
            </div>
            {/* info */}
            <div data-reveal="right">
              <div style={{ position:'sticky', top:'120px' }}>
                <span className="tag">{lang==='tr'?p.cat:p.cat_en}</span>
                <h1 className="h-xl" style={{ margin:'18px 0 8px', fontSize:'clamp(40px,5vw,72px)' }}>{p.name[lang]}</h1>
                <div className="indexnum" style={{ fontFamily:'var(--mono)', fontSize:'20px', letterSpacing:'.05em' }}>{p.price}</div>
                <p className="lead" style={{ marginTop:'26px' }}>{p.desc[lang]}</p>

                <div className="kicker no-rule" style={{ margin:'40px 0 18px' }}>{t('products.spec')}</div>
                <div style={{ borderTop:'1px solid var(--line)' }}>
                  {specs.map((s,i) => (
                    <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'15px 0', borderBottom:'1px solid var(--line)', gap:'16px' }}>
                      <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.14em', textTransform:'uppercase' }}>{s[0]}</span>
                      <span style={{ fontWeight:300, textAlign:'right' }}>{s[1]}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display:'flex', gap:'14px', marginTop:'34px', flexWrap:'wrap' }}>
                  <button className="btn solid" onClick={()=>go('contact')} data-cursor>{t('products.enquire')} <Arrow /></button>
                  <button className="btn" onClick={()=>go('contact')} data-cursor>{t('cta.wholesale')}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* next product */}
      <section style={{ marginTop:'12vh', borderTop:'1px solid var(--line)' }}>
        <a href="#" data-cursor onClick={(e)=>{e.preventDefault(); go('product:'+next.id);}}
           style={{ display:'block', padding:'56px 0' }}>
          <div className="wrap" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:'20px' }}>
            <div>
              <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.2em', textTransform:'uppercase' }}>{lang==='tr'?'Sıradaki':'Next'}</span>
              <div className="h-lg" style={{ marginTop:'8px' }}>{next.name[lang]}</div>
            </div>
            <span className="indexnum" style={{ fontSize:'48px' }}><Arrow /></span>
          </div>
        </a>
      </section>
    </main>
  );
}

Object.assign(window, { ProductCard, Products, ProductDetail });
