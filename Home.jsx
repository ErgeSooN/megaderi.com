// Home.jsx — landing page
const { useState: useS, useEffect: useE, useRef: useR } = React;

/* count-up stat */
function CountUp({ value }){
  const ref = useR(null);
  const [shown, setShown] = useS(value);
  useE(() => {
    const m = String(value).match(/^([\d]+)(.*)$/);
    if (!m){ setShown(value); return; }
    const target = parseInt(m[1],10), suffix = m[2];
    const el = ref.current;
    const io = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (e.isIntersecting){
          let s = 0; const dur = 1400, t0 = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now-t0)/dur);
            const eased = 1 - Math.pow(1-p, 3);
            setShown(Math.round(eased*target) + suffix);
            if (p<1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.unobserve(e.target);
        }
      });
    }, { threshold: .5 });
    if (el) io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className="tnum">{shown}</span>;
}

function Home({ lang, go, anim }){
  const t = makeT(lang);
  const heroRef = useR(null);
  const [py, setPy] = useS(0);

  useE(() => {
    if (!anim) return;
    let raf = 0;
    const on = () => { raf = requestAnimationFrame(() => setPy(window.scrollY)); };
    window.addEventListener('scroll', on, { passive:true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, [anim]);

  useRevealObserver([lang]);

  const stats = t('stats.items');
  const steps = t('home.steps');
  const featured = PRODUCTS.slice(0, 3);

  return (
    <main>
      {/* ===== HERO ===== */}
      <section ref={heroRef} style={{ minHeight:'100vh', display:'flex', alignItems:'center', paddingTop:'120px', paddingBottom:'60px' }}>
        <div className="wrap" style={{ width:'100%' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1.55fr .9fr', gap:'48px', alignItems:'center' }} className="hero-grid">
            <div>
              <div data-reveal="fade" className="kicker" style={{ marginBottom:'34px' }}>{t('hero.eyebrow')}</div>
              <h1 className="display" style={{ margin:0 }}>
                <span className="clip-rise in" style={{ transitionDelay:'.05s' }}><span>{t('hero.l1')}</span></span>
                <span className="clip-rise in" style={{ transitionDelay:'.15s' }}><span className="serif-it" style={{ color:'var(--gold)' }}>{t('hero.l2')}</span></span>
                <span className="clip-rise in" style={{ transitionDelay:'.25s' }}><span>{t('hero.l3')}</span></span>
              </h1>
              <p className="lead" data-reveal data-delay="3" style={{ marginTop:'36px' }}>{t('hero.sub')}</p>
              <div data-reveal data-delay="4" style={{ display:'flex', gap:'18px', marginTop:'42px', flexWrap:'wrap' }}>
                <button className="btn solid" onClick={()=>go('products')} data-cursor>{t('cta.collection')} <Arrow /></button>
                <button className="btn" onClick={()=>go('about')} data-cursor>{t('cta.story')}</button>
              </div>
            </div>

            <div style={{ position:'relative' }} className="hero-media">
              <div style={{ transform:`translateY(${py*-0.06}px)` }}>
                <Placeholder label="hero · kemer 3:4" ratio="3 / 4" className="gold-tint" style={{ borderColor:'var(--line-gold)' }} />
              </div>
              <div style={{ position:'absolute', bottom:'-26px', left:'-26px', width:'46%', transform:`translateY(${py*0.05}px)` }}>
                <Placeholder label="detay · toka" ratio="1 / 1" />
              </div>
              <div className="eyebrow-v faint" style={{ position:'absolute', top:0, right:'-34px', fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.3em' }}>EST. 1987 — İZMİR</div>
            </div>
          </div>

          <div data-reveal="fade" style={{ display:'flex', alignItems:'center', gap:'14px', marginTop:'7vh', color:'var(--cream-faint)' }}>
            <span style={{ display:'inline-block', width:'1px', height:'46px', background:'var(--gold)', animation: anim?'pulseH 2s var(--ease) infinite':'none', transformOrigin:'top' }}></span>
            <span style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.24em', textTransform:'uppercase' }}>{t('hero.scroll')}</span>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <section style={{ borderBlock:'1px solid var(--line)', paddingBlock:'26px', background:'var(--ink-1)' }}>
        <Marquee words={t('marquee.words')} />
      </section>

      {/* ===== INTRO ===== */}
      <section style={{ paddingBlock:'14vh' }}>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'auto 1fr', gap:'clamp(28px,6vw,90px)', alignItems:'start' }} className="two-col">
            <div data-reveal="left"><Kicker>{t('home.introKick')}</Kicker></div>
            <p className="h-md" data-reveal style={{ fontWeight:400, lineHeight:1.18, maxWidth:'20ch', textWrap:'balance' }}>
              {t('home.intro')}
            </p>
          </div>
        </div>
      </section>

      {/* ===== FEATURED COLLECTION ===== */}
      <section style={{ paddingBottom:'12vh' }}>
        <div className="wrap">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'52px', flexWrap:'wrap', gap:'18px' }}>
            <div>
              <Kicker>{t('home.colKick')}</Kicker>
              <h2 className="h-lg" data-reveal style={{ marginTop:'18px', marginBottom:0 }}>{t('home.colTitle')}</h2>
            </div>
            <button className="link-u" onClick={()=>go('products')} data-cursor>{t('cta.all')} <Arrow /></button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'28px' }} className="prod-grid-3">
            {featured.map((p,i) => (
              <div key={p.id} data-reveal data-delay={String(i+1)}>
                <ProductCard p={p} lang={lang} onClick={()=>go('product:'+p.id)} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CRAFT ===== */}
      <section style={{ paddingBlock:'12vh', background:'var(--ink-1)', borderBlock:'1px solid var(--line)' }}>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.1fr', gap:'clamp(32px,6vw,80px)', alignItems:'start' }} className="two-col">
            <div style={{ position:'sticky', top:'120px' }} className="craft-sticky">
              <Kicker>{t('home.craftKick')}</Kicker>
              <h2 className="h-lg" data-reveal style={{ marginTop:'20px', whiteSpace:'pre-line' }}>{t('home.craftTitle')}</h2>
              <div data-reveal style={{ marginTop:'30px' }}>
                <Placeholder label="atölye · usta eli 4:3" ratio="4 / 3" />
              </div>
            </div>
            <div>
              {steps.map((s,i) => (
                <div key={i} data-reveal data-delay={String(i)} style={{ display:'grid', gridTemplateColumns:'auto 1fr', gap:'24px', padding:'30px 0', borderBottom:'1px solid var(--line)' }}>
                  <div className="indexnum" style={{ fontSize:'42px', lineHeight:1 }}>0{i+1}</div>
                  <div>
                    <h3 className="h-md" style={{ margin:'0 0 10px' }}>{s[0]}</h3>
                    <p className="muted" style={{ fontWeight:300, margin:0, maxWidth:'42ch' }}>{s[1]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{ paddingBlock:'13vh' }}>
        <div className="wrap">
          <h2 className="h-lg serif-it" data-reveal style={{ textAlign:'center', maxWidth:'18ch', margin:'0 auto 70px', color:'var(--cream)' }}>{t('stats.title')}</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'24px', borderTop:'1px solid var(--line)' }} className="stats-grid">
            {stats.map((s,i) => (
              <div key={i} data-reveal data-delay={String(i)} style={{ padding:'40px 8px', borderRight: i<3?'1px solid var(--line)':'none', textAlign:'center' }} className="stat-cell">
                <div className="display" style={{ fontSize:'clamp(54px,7vw,92px)', color:'var(--gold)', lineHeight:1 }}><CountUp value={s[0]} /></div>
                <div className="muted" style={{ fontFamily:'var(--mono)', fontSize:'12px', letterSpacing:'.16em', textTransform:'uppercase', marginTop:'16px' }}>{s[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== B2B ===== */}
      <section style={{ paddingBottom:'4vh' }}>
        <div className="wrap">
          <div style={{ position:'relative', border:'1px solid var(--line-gold)', padding:'clamp(34px,6vw,80px)', overflow:'hidden' }} data-reveal>
            <div style={{ position:'absolute', inset:0, opacity:.5 }}>
              <Placeholder label="" style={{ height:'100%', border:'none', opacity:.4 }} />
            </div>
            <div style={{ position:'relative', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:'48px', alignItems:'center' }} className="two-col">
              <div>
                <Kicker>{t('home.b2bKick')}</Kicker>
                <h2 className="h-lg" style={{ marginTop:'20px', marginBottom:'20px', whiteSpace:'pre-line' }}>{t('home.b2bTitle')}</h2>
                <p className="lead">{t('home.b2bText')}</p>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'16px', alignItems:'flex-start' }}>
                <button className="btn solid" onClick={()=>go('contact')} data-cursor>{t('cta.wholesale')} <Arrow /></button>
                <button className="btn" onClick={()=>go('contact')} data-cursor>{t('cta.contact')}</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { Home, CountUp });
