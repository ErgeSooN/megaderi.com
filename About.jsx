// About.jsx
function About({ lang, go }){
  const t = makeT(lang);
  useRevealObserver([lang]);
  const values = t('about.values');
  const team = lang==='tr'
    ? [['Halil','Kurucu ustabaşı'],['Mehmet','Kesim ustası'],['Ayşe','Dikiş atölyesi'],['Deniz','Toka & döküm']]
    : [['Halil','Founding master'],['Mehmet','Cutting master'],['Ayşe','Stitching atelier'],['Deniz','Buckle & casting']];

  return (
    <main style={{ paddingTop:'150px' }}>
      {/* header */}
      <section>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:'48px', alignItems:'end' }} className="two-col">
            <div>
              <Kicker>{t('about.eyebrow')}</Kicker>
              <h1 className="display" data-reveal style={{ margin:'24px 0 0', whiteSpace:'pre-line' }}>{t('about.title')}</h1>
            </div>
            <p className="lead" data-reveal style={{ marginBottom:'10px' }}>{t('about.lead')}</p>
          </div>
        </div>
      </section>

      {/* big image */}
      <section style={{ marginTop:'7vh' }}>
        <div className="wrap">
          <div data-reveal="fade"><Placeholder label="atölye geneli · 16:9" ratio="16 / 9" /></div>
        </div>
      </section>

      {/* story */}
      <section style={{ paddingBlock:'13vh' }}>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'auto 1.4fr', gap:'clamp(28px,6vw,90px)', alignItems:'start' }} className="two-col">
            <div data-reveal="left" style={{ position:'sticky', top:'120px' }}>
              <Kicker>{t('about.storyKick')}</Kicker>
              <div className="display" style={{ fontSize:'clamp(80px,12vw,160px)', color:'var(--gold)', lineHeight:.8, marginTop:'24px' }}>87</div>
            </div>
            <div data-reveal style={{ whiteSpace:'pre-line', fontSize:'clamp(18px,1.8vw,23px)', lineHeight:1.65, fontWeight:300, color:'var(--cream-dim)', maxWidth:'58ch' }}>
              {t('about.body')}
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section style={{ paddingBlock:'12vh', background:'var(--ink-1)', borderBlock:'1px solid var(--line)' }}>
        <div className="wrap">
          <Kicker>{t('about.valuesKick')}</Kicker>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'1px', background:'var(--line)', marginTop:'40px', border:'1px solid var(--line)' }} className="val-grid">
            {values.map((v,i) => (
              <div key={i} data-reveal data-delay={String(i)} style={{ background:'var(--ink-1)', padding:'clamp(28px,4vw,52px)' }}>
                <div className="indexnum" style={{ fontFamily:'var(--mono)', fontSize:'13px', letterSpacing:'.1em' }}>0{i+1}</div>
                <h3 className="h-md" style={{ margin:'18px 0 12px' }}>{v[0]}</h3>
                <p className="muted" style={{ fontWeight:300, margin:0, maxWidth:'40ch' }}>{v[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* team */}
      <section style={{ paddingBlock:'13vh' }}>
        <div className="wrap">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'46px', flexWrap:'wrap', gap:'16px' }}>
            <div><Kicker>{t('about.teamKick')}</Kicker><h2 className="h-lg" data-reveal style={{ marginTop:'16px', marginBottom:0 }}>{t('about.teamTitle')}</h2></div>
            <p className="muted" style={{ maxWidth:'30ch', fontWeight:300 }}>{lang==='tr'?'Üç kuşak, aynı tezgâhın etrafında.':'Three generations, around the same bench.'}</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'22px' }} className="prod-grid-3">
            {team.map((m,i) => (
              <div key={i} data-reveal data-delay={String((i%4))}>
                <Placeholder label={`portre · ${m[0].toLowerCase()} 4:5`} ratio="4 / 5" />
                <h3 style={{ fontFamily:'var(--serif)', fontSize:'24px', margin:'16px 0 4px' }}>{m[0]}</h3>
                <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.14em', textTransform:'uppercase' }}>{m[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* quote */}
      <section style={{ paddingBlock:'8vh' }}>
        <div className="wrap" style={{ textAlign:'center' }}>
          <p className="display serif-it" data-reveal style={{ fontSize:'clamp(30px,5vw,72px)', maxWidth:'18ch', margin:'0 auto', lineHeight:1.1, color:'var(--cream)' }}>
            “{lang==='tr'?'Bir kemer, sahibini her gün sessizce taşır.':'A belt quietly carries its owner, every single day.'}”
          </p>
          <div className="faint" style={{ fontFamily:'var(--mono)', fontSize:'12px', letterSpacing:'.2em', textTransform:'uppercase', marginTop:'34px' }}>— Halil Usta, 1987</div>
        </div>
      </section>
    </main>
  );
}
Object.assign(window, { About });
