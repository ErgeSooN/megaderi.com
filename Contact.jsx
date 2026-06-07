// Contact.jsx
const { useState: useSC } = React;

function Field({ label, children, filled }){
  return <div className={`field ${filled ? 'filled':''}`}><label>{label}</label>{children}</div>;
}

function Contact({ lang }){
  const t = makeT(lang);
  useRevealObserver([lang]);
  const [f, setF] = useSC({ name:'', email:'', type:0, message:'' });
  const [sent, setSent] = useSC(false);
  const [err, setErr] = useSC({});
  const up = (k,v) => setF(s => ({ ...s, [k]:v }));
  const typeOpts = t('contact.form.typeOpts');

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 1;
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 1;
    if (!f.message.trim()) er.message = 1;
    setErr(er);
    if (Object.keys(er).length === 0) setSent(true);
  };

  const info = [
    [t('contact.studio'), 'Kemeraltı Çarşısı No.114\n35250 Konak · İzmir'],
    ['E-posta', 'merhaba@megaderi.com'],
    [lang==='tr'?'Telefon':'Phone', '+90 232 000 00 00'],
    [t('contact.hours'), t('contact.hoursVal')],
  ];

  return (
    <main style={{ paddingTop:'150px' }}>
      <section>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'1.1fr 1fr', gap:'48px', alignItems:'end', borderBottom:'1px solid var(--line)', paddingBottom:'48px' }} className="two-col">
            <div>
              <Kicker>{t('contact.eyebrow')}</Kicker>
              <h1 className="display" data-reveal style={{ margin:'24px 0 0' }}>{t('contact.title')}</h1>
            </div>
            <p className="lead" data-reveal style={{ marginBottom:'10px' }}>{t('contact.lead')}</p>
          </div>
        </div>
      </section>

      <section style={{ paddingBlock:'9vh' }}>
        <div className="wrap">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(36px,6vw,90px)', alignItems:'start' }} className="two-col">
            {/* form */}
            <div data-reveal="left">
              {sent ? (
                <div style={{ border:'1px solid var(--line-gold)', padding:'48px', textAlign:'center' }}>
                  <div style={{ color:'var(--gold)', fontSize:'40px', marginBottom:'18px' }}>✦</div>
                  <p className="h-md" style={{ margin:0 }}>{t('contact.form.sent')}</p>
                  <button className="btn" style={{ marginTop:'30px' }} onClick={()=>{ setSent(false); setF({name:'',email:'',type:0,message:''}); }}>
                    {lang==='tr'?'Yeni mesaj':'New message'}
                  </button>
                </div>
              ) : (
              <form onSubmit={submit} noValidate>
                <Field label={t('contact.form.name')} filled={!!f.name}>
                  <input value={f.name} onChange={e=>up('name', e.target.value)} style={err.name?{borderColor:'var(--gold-deep)'}:{}} />
                </Field>
                <Field label={t('contact.form.email')} filled={!!f.email}>
                  <input type="email" value={f.email} onChange={e=>up('email', e.target.value)} />
                </Field>
                <div className="field filled" style={{ paddingTop:'22px' }}>
                  <label style={{ top:0, color:'var(--gold)', fontSize:'10px' }}>{t('contact.form.type')}</label>
                  <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', paddingTop:'6px', paddingBottom:'12px' }}>
                    {typeOpts.map((o,i) => (
                      <button type="button" key={i} data-cursor onClick={()=>up('type', i)}
                        style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.1em', padding:'8px 14px',
                          border:'1px solid', borderColor: f.type===i?'var(--gold)':'var(--line)',
                          background: f.type===i?'var(--gold)':'transparent', color: f.type===i?'var(--ink)':'var(--cream-dim)', transition:'all .3s' }}>{o}</button>
                    ))}
                  </div>
                </div>
                <Field label={t('contact.form.message')} filled={!!f.message}>
                  <textarea value={f.message} onChange={e=>up('message', e.target.value)} rows="4" />
                </Field>
                <button className="btn solid" style={{ marginTop:'34px' }} data-cursor>{t('cta.send')} <Arrow /></button>
              </form>
              )}
            </div>

            {/* info + map */}
            <div data-reveal="right">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px', background:'var(--line)', border:'1px solid var(--line)', marginBottom:'24px' }}>
                {info.map((b,i) => (
                  <div key={i} style={{ background:'var(--ink)', padding:'26px 24px' }}>
                    <div className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase', marginBottom:'10px' }}>{b[0]}</div>
                    <div style={{ whiteSpace:'pre-line', fontWeight:300, lineHeight:1.5 }}>{b[1]}</div>
                  </div>
                ))}
              </div>
              {/* map placeholder */}
              <div style={{ position:'relative' }}>
                <Placeholder label={t('contact.map')} ratio="16 / 10" />
                <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', textAlign:'center' }}>
                  <div style={{ width:'14px', height:'14px', border:'2px solid var(--gold)', borderRadius:'50%', margin:'0 auto', position:'relative' }}>
                    <span style={{ position:'absolute', inset:'-9px', border:'1px solid var(--line-gold)', borderRadius:'50%', animation:'pulseRing 2.4s ease-out infinite' }}></span>
                  </div>
                </div>
              </div>
              <div style={{ marginTop:'24px', display:'flex', gap:'18px', alignItems:'center' }}>
                <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase' }}>{t('contact.follow')}</span>
                {['Instagram','Pinterest','LinkedIn'].map(s=>(<a key={s} className="link-u" href="#" onClick={e=>e.preventDefault()} style={{ fontSize:'11px' }}>{s}</a>))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
Object.assign(window, { Contact });
