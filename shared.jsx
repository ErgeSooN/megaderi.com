// shared.jsx — i18n dictionary + shared UI primitives
const { useState, useEffect, useRef, createContext, useContext } = React;

/* ============================================================
   i18n  —  TR / EN
   ============================================================ */
const STR = {
  nav: {
    home:     { tr: 'Anasayfa',    en: 'Home' },
    about:    { tr: 'Hakkımızda',  en: 'About' },
    products: { tr: 'Ürünler',     en: 'Products' },
    blog:     { tr: 'Blog',        en: 'Journal' },
    contact:  { tr: 'İletişim',    en: 'Contact' },
    admin:    { tr: 'Yönetim',     en: 'Admin' },
  },
  cta: {
    collection: { tr: 'Koleksiyonu Keşfet', en: 'Explore Collection' },
    story:      { tr: 'Hikâyemiz',           en: 'Our Story' },
    wholesale:  { tr: 'Toptan Talep',        en: 'Wholesale Inquiry' },
    contact:    { tr: 'Bize Ulaşın',         en: 'Get in Touch' },
    all:        { tr: 'Tümünü Gör',          en: 'View All' },
    read:       { tr: 'Yazıyı Oku',          en: 'Read Article' },
    back:       { tr: 'Geri',                en: 'Back' },
    send:       { tr: 'Mesajı Gönder',       en: 'Send Message' },
  },
  hero: {
    eyebrow: { tr: 'El Yapımı Deri Kemer · 1987’den beri', en: 'Handcrafted Leather Belts · Since 1987' },
    l1: { tr: 'Belde',     en: 'Worn' },
    l2: { tr: 'taşınan',   en: 'with' },
    l3: { tr: 'zanaat.',   en: 'pride.' },
    sub: {
      tr: 'Anadolu’nun usta ellerinde tabaklanan tam tabaka deriden, ömürlük dayanan kemerler. Tek tek elde dikilir, numaralanır, imzalanır.',
      en: 'Belts cut from full-grain leather, tanned by Anatolian master hands. Each one hand-stitched, numbered and signed — built to outlast trends.',
    },
    scroll: { tr: 'Kaydır', en: 'Scroll' },
  },
  marquee: {
    words: {
      tr: ['TAM TABAKA DERİ', 'EL DİKİŞİ', 'SOLİD PİRİNÇ TOKA', 'ÖMÜRLÜK GARANTİ', 'ATÖLYE ÜRETİMİ'],
      en: ['FULL-GRAIN LEATHER', 'HAND-STITCHED', 'SOLID BRASS BUCKLE', 'LIFETIME WARRANTY', 'ATELIER MADE'],
    },
  },
  stats: {
    title: { tr: 'Rakamlarla değil, dokuyla ölçülür.', en: 'Measured not in numbers, but in grain.' },
    items: {
      tr: [
        ['38', 'yıllık atölye'],
        ['100%', 'tam tabaka deri'],
        ['9', 'usta ustabaşı'],
        ['40+', 'ihracat ülkesi'],
      ],
      en: [
        ['38', 'years of craft'],
        ['100%', 'full-grain hide'],
        ['9', 'master artisans'],
        ['40+', 'export countries'],
      ],
    },
  },
  home: {
    introKick: { tr: 'Felsefe', en: 'Philosophy' },
    intro: {
      tr: 'Bir kemer aksesuar değil, mirastır. megaderi, hızlı modaya inat; yılları taşıyacak, eskidikçe güzelleşen parçalar üretir.',
      en: 'A belt is not an accessory — it is an inheritance. megaderi makes pieces that defy fast fashion; objects that age into beauty.',
    },
    colKick:   { tr: 'Seçili Koleksiyon', en: 'Selected Collection' },
    colTitle:  { tr: 'İmza parçalar', en: 'Signature pieces' },
    craftKick: { tr: 'Zanaat', en: 'The Craft' },
    craftTitle:{ tr: 'Deriden kemere,\nyedi el.', en: 'From hide to belt,\nseven hands.' },
    steps: {
      tr: [
        ['Seçim', 'Yalnızca en üst tabaka, kusursuz deriler atölyeye girer.'],
        ['Kesim', 'Damar yönüne göre, fire vermeden tek bıçakla kesilir.'],
        ['Dikiş', 'İki iğne, balmumlu keten iplikle elde sırt dikişi.'],
        ['Tav', 'Pirinç toka elle perdahlanır, deri doğal yağıyla beslenir.'],
      ],
      en: [
        ['Selection', 'Only the top layer of flawless hides enters the atelier.'],
        ['Cutting', 'Cut along the grain, single-blade, zero waste.'],
        ['Stitching', 'Two needles, waxed linen thread, hand saddle-stitch.'],
        ['Finishing', 'Brass buckle hand-burnished, leather fed with natural oils.'],
      ],
    },
    b2bKick:   { tr: 'Toptan & İş Ortaklığı', en: 'Wholesale & Partnership' },
    b2bTitle:  { tr: 'Vitrininizde\nbir imza.', en: 'A signature\nfor your shelf.' },
    b2bText:   {
      tr: 'Butiklere, konsept mağazalara ve özel etiket projelerine üretim yapıyoruz. Düşük adetli koleksiyonlardan tam ölçekli siparişlere.',
      en: 'We produce for boutiques, concept stores and private-label projects — from small-batch capsules to full-scale orders.',
    },
  },
  about: {
    eyebrow: { tr: 'Hakkımızda', en: 'About' },
    title:   { tr: 'Bir derinin\nömrü.', en: 'The life\nof a hide.' },
    lead: {
      tr: 'megaderi, 1987’de İzmir’in bir ara sokağında, tek bir kesim tezgâhı ve bir aile sırrıyla başladı. Bugün üç kuşak, aynı tezgâhın etrafında çalışıyor.',
      en: 'megaderi began in 1987 in a backstreet of İzmir, with a single cutting bench and a family secret. Today, three generations work around that same bench.',
    },
    storyKick:{ tr: 'Hikâye', en: 'Story' },
    body: {
      tr: 'Dedemiz Halil Usta, bir kemerin insanı her gün sessizce taşıdığına inanırdı. Görünmez ama vazgeçilmez. Bu yüzden biz, görünmeyen yerleri de görünenler kadar özenle işleriz: gizli dikişi, kenar boyasını, toka pimini.\n\nMakineye değil, ele güveniriz. Bir megaderi kemeri yıllar içinde rengini koyulaştırır, sahibinin hareketlerini öğrenir ve zamanla yalnızca ona ait bir nesneye dönüşür.',
      en: 'Our grandfather, Halil Usta, believed a belt quietly carries a person every single day. Invisible, yet indispensable. So we work the unseen parts as carefully as the seen — the hidden seam, the edge paint, the buckle pin.\n\nWe trust the hand, not the machine. A megaderi belt deepens in colour over the years, learns its owner’s movements, and becomes an object that belongs to no one else.',
    },
    valuesKick:{ tr: 'İlkeler', en: 'Principles' },
    values: {
      tr: [
        ['Sadece tam tabaka', 'Suni ya da bölünmüş deri kullanmayız. Asla.'],
        ['Onarılabilirlik', 'Yıllar sonra bile dikişini söker, yenileriz.'],
        ['Şeffaf üretim', 'Her kemerin tabakhanesi ve ustası bellidir.'],
        ['Yavaş üretim', 'Günde sınırlı sayıda kemer. Acele yok.'],
      ],
      en: [
        ['Full-grain only', 'We never use bonded or split leather. Ever.'],
        ['Repairability', 'Even years later, we re-stitch and restore.'],
        ['Transparent making', 'Every belt’s tannery and maker is known.'],
        ['Slow production', 'A limited number of belts a day. No rush.'],
      ],
    },
    teamKick: { tr: 'Atölye', en: 'The Atelier' },
    teamTitle:{ tr: 'Eller', en: 'The Hands' },
  },
  products: {
    eyebrow: { tr: 'Koleksiyon', en: 'Collection' },
    title:   { tr: 'Kemerler', en: 'The Belts' },
    lead: {
      tr: 'Her parça, damar yönüne göre tek deriden kesilir. Aşağıdaki tüm modeller ölçüye göre ve özel toka ile üretilebilir.',
      en: 'Each piece is cut from a single hide along the grain. Every model below can be made to measure with a custom buckle.',
    },
    filters: {
      tr: ['Tümü', 'Klasik', 'Spor', 'Kadın', 'El Yapımı', 'Toka Koleksiyonu'],
      en: ['All', 'Classic', 'Sport', 'Women', 'Handmade', 'Buckles'],
    },
    detailKick: { tr: 'Ürün', en: 'Product' },
    spec:    { tr: 'Özellikler', en: 'Specification' },
    enquire: { tr: 'Bu Model İçin Teklif Al', en: 'Request a Quote' },
  },
  blog: {
    eyebrow: { tr: 'Günlük', en: 'Journal' },
    title:   { tr: 'Deri üzerine\nyazılar.', en: 'Notes on\nleather.' },
    lead: {
      tr: 'Bakım rehberleri, tabakhane notları ve zanaatın ardındaki hikâyeler.',
      en: 'Care guides, tannery notes and the stories behind the craft.',
    },
    featured:{ tr: 'Öne Çıkan', en: 'Featured' },
    recent:  { tr: 'Son Yazılar', en: 'Recent' },
    min:     { tr: 'dk okuma', en: 'min read' },
    empty:   { tr: 'Henüz yazı yok. Yönetim panelinden ilk yazını ekle.', en: 'No articles yet. Add your first from the admin panel.' },
  },
  contact: {
    eyebrow: { tr: 'İletişim', en: 'Contact' },
    title:   { tr: 'Konuşalım.', en: 'Let’s talk.' },
    lead: {
      tr: 'Özel sipariş, toptan ya da bir merak — atölyemiz size yazmanızı bekliyor.',
      en: 'Bespoke orders, wholesale, or simple curiosity — the atelier is glad to hear from you.',
    },
    form: {
      name:    { tr: 'Adınız Soyadınız', en: 'Full Name' },
      email:   { tr: 'E-posta', en: 'Email' },
      type:    { tr: 'Konu', en: 'Subject' },
      typeOpts:{ tr: ['Genel', 'Özel sipariş', 'Toptan / B2B', 'Basın'], en: ['General', 'Bespoke order', 'Wholesale / B2B', 'Press'] },
      message: { tr: 'Mesajınız', en: 'Your message' },
      sent:    { tr: 'Teşekkürler — mesajınız atölyemize ulaştı.', en: 'Thank you — your message reached the atelier.' },
    },
    studio:  { tr: 'Atölye', en: 'Atelier' },
    hours:   { tr: 'Çalışma Saatleri', en: 'Hours' },
    hoursVal:{ tr: 'Pzt–Cmt · 09:00–18:30', en: 'Mon–Sat · 09:00–18:30' },
    follow:  { tr: 'Takip Edin', en: 'Follow' },
    map:     { tr: 'harita · İzmir atölyesi', en: 'map · İzmir atelier' },
  },
  footer: {
    tagline: { tr: 'Belde taşınan zanaat.', en: 'Craft, worn close.' },
    nav:     { tr: 'Menü', en: 'Menu' },
    legal:   { tr: 'megaderi zanaat atölyesi. Tüm hakları saklıdır.', en: 'megaderi craft atelier. All rights reserved.' },
    news:    { tr: 'Atölyeden haberler', en: 'News from the atelier' },
    newsSub: { tr: 'Yeni koleksiyon ve bakım ipuçları, ayda bir.', en: 'New collections and care tips, once a month.' },
    sub:     { tr: 'Kaydol', en: 'Subscribe' },
  },
};

function makeT(lang){
  return (path) => {
    const parts = path.split('.');
    let n = STR;
    for (const p of parts) n = n && n[p];
    if (n == null) return path;
    if (typeof n === 'object' && (n.tr !== undefined || n.en !== undefined)) return n[lang];
    return n[lang] !== undefined ? n[lang] : n;
  };
}

/* ============================================================
   Reveal — scroll + initial-pass (robust across capture/headless
   contexts where IntersectionObserver callbacks don't fire)
   ============================================================ */
function useRevealObserver(deps){
  useEffect(() => {
    let els = Array.from(document.querySelectorAll('[data-reveal], .clip-rise'));
    const check = () => {
      if (!document.documentElement.classList.contains('reveals-on')){ return; }
      const vh = window.innerHeight || document.documentElement.clientHeight;
      els = els.filter(el => {
        if (el.classList.contains('in')) return false;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > -40){ el.classList.add('in'); return false; }
        return true;
      });
    };
    check();
    const t1 = setTimeout(check, 80);
    const t2 = setTimeout(check, 360);
    const t3 = setTimeout(check, 900);
    window.addEventListener('scroll', check, { passive:true });
    window.addEventListener('resize', check);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, deps || []);
}

/* ============================================================
   Primitives
   ============================================================ */
function Arrow({ d = 'right' }){
  const r = { right:'→', down:'↓', left:'←', up:'↑', ne:'↗' };
  return <span className="arr" aria-hidden="true">{r[d]}</span>;
}

function Placeholder({ label, ratio, className = '', style = {} }){
  const s = { ...style };
  if (ratio) s.aspectRatio = ratio;
  return <div className={`ph ${className}`} data-label={label} style={s}></div>;
}

function Kicker({ children, noRule, className = '' }){
  return <span className={`kicker ${noRule ? 'no-rule':''} ${className}`}>{children}</span>;
}

function Marquee({ words, className = '' }){
  const row = [...words, ...words];
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} style={{ display:'inline-flex', alignItems:'center' }}>
            <span style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontSize:'clamp(28px,4vw,56px)', padding:'0 .5em', color:'var(--cream)' }}>{w}</span>
            <span style={{ color:'var(--gold)', fontSize:'18px' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Footer
   ============================================================ */
function Footer({ lang, go }){
  const t = makeT(lang);
  const links = ['home','about','products','blog','contact'];
  return (
    <footer style={{ position:'relative', zIndex:2, borderTop:'1px solid var(--line)', marginTop:'10vh', paddingTop:'80px', paddingBottom:'40px' }}>
      <div className="wrap">
        <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr 1.3fr', gap:'48px', alignItems:'start' }} className="foot-grid">
          <div>
            <div className="wordmark" style={{ fontSize:'34px' }}>megaderi<span className="dot">.</span></div>
            <p className="muted" style={{ fontWeight:300, maxWidth:'34ch', marginTop:'14px' }}>{t('footer.tagline')}</p>
            <div style={{ display:'flex', gap:'18px', marginTop:'26px' }}>
              {['Instagram','Pinterest','LinkedIn'].map(s => (
                <a key={s} className="link-u" href="#" onClick={e=>e.preventDefault()} style={{ fontSize:'11px' }}>{s}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="kicker no-rule" style={{ marginBottom:'20px' }}>{t('footer.nav')}</div>
            <nav style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
              {links.map(k => (
                <a key={k} href="#" onClick={(e)=>{e.preventDefault(); go(k);}}
                   style={{ fontFamily:'var(--serif)', fontSize:'22px', color:'var(--cream-dim)', transition:'color .4s', width:'fit-content' }}
                   onMouseEnter={e=>e.currentTarget.style.color='var(--gold)'}
                   onMouseLeave={e=>e.currentTarget.style.color='var(--cream-dim)'}>{t('nav.'+k)}</a>
              ))}
            </nav>
          </div>
          <div>
            <div className="kicker no-rule" style={{ marginBottom:'14px' }}>{t('footer.news')}</div>
            <p className="muted" style={{ fontWeight:300, fontSize:'14px', marginBottom:'18px' }}>{t('footer.newsSub')}</p>
            <form onSubmit={e=>e.preventDefault()} style={{ display:'flex', borderBottom:'1px solid var(--line-gold)' }}>
              <input placeholder="e-mail" style={{ flex:1, background:'transparent', border:0, outline:0, color:'var(--cream)', fontFamily:'var(--sans)', fontWeight:300, padding:'10px 0' }} />
              <button className="link-u" style={{ fontSize:'11px' }}>{t('footer.sub')} <Arrow /></button>
            </form>
            <div style={{ marginTop:'30px', display:'flex', gap:'10px', flexWrap:'wrap' }}>
              <a className="tag" href="Teknik-Rehber.html" style={{ textDecoration:'none' }}>◆ {lang==='tr'?'Teknik Rehber':'Tech Guide'}</a>
            </div>
          </div>
        </div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'70px', paddingTop:'24px', borderTop:'1px solid var(--line)', flexWrap:'wrap', gap:'12px' }}>
          <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.12em' }}>© {new Date().getFullYear()} {t('footer.legal')}</span>
          <span className="faint" style={{ fontFamily:'var(--mono)', fontSize:'11px', letterSpacing:'.12em' }}>İZMİR · TÜRKİYE — 38.42°N 27.14°E</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { STR, makeT, useRevealObserver, Arrow, Placeholder, Kicker, Marquee, Footer });
