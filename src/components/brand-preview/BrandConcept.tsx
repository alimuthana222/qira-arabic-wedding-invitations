import { useState, type FormEvent } from 'react';
import { ClientOnly } from '@tanstack/react-router';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import s from './brand-preview.module.css';

const concepts = [
  { name: 'إيقاع الرافدين', kind: 'lapis', description: 'عمق اللازورد · هندسة هادئة' },
  { name: 'ضوء على دجلة', kind: 'tile', description: 'فيروز عراقي · مساحة للتنفس' },
  { name: 'ذاكرة الطين', kind: 'clay', description: 'طين مشوي · حضور دافئ' },
] as const;
const swatches = [
  { name: 'حبر اللازورد', hex: '#18243D', color: 'var(--ink)' },
  { name: 'فيروز المزجّج', hex: '#599C96', color: 'var(--tile)' },
  { name: 'طين هادئ', hex: '#AE7963', color: 'var(--clay)' },
  { name: 'حجر النهر', hex: '#EEF2F4', color: 'var(--stone)' },
  { name: 'ضباب أزرق', hex: '#C6D5DF', color: 'var(--mist)' },
];

function Motif({ variant = 'relief' }: { variant?: 'relief' | 'tile' | 'arches' }) {
  return <svg viewBox="0 0 400 280" fill="none" aria-hidden="true">
    {variant === 'relief' && Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${i * 50 - 10} 0)`}>
      <path d="M0 280V180h10v-25h10v-25h10v-25h10V0M0 0v50h10v25h10v25h10v25h10v155" stroke="currentColor" strokeWidth="1.1" />
      <path d="M-15 280V210H-5v-25h10v-25h10v-25h10V0" stroke="currentColor" strokeWidth=".6" opacity=".5" />
    </g>)}
    {variant === 'tile' && Array.from({ length: 35 }, (_, i) => {
      const x = (i % 7) * 65; const y = Math.floor(i / 7) * 65;
      return <g key={i} transform={`translate(${x} ${y})`}><path d="m0-28 28 28L0 28-28 0Z" stroke="currentColor" strokeWidth="1.3" /><path d="M-14-14h28v28h-28Z" stroke="currentColor" strokeWidth=".7" /><path d="M-4 0h8M0-4v8" stroke="currentColor" /></g>;
    })}
    {variant === 'arches' && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i*55-20} 280V115q0-75 27-90 27 15 27 90v165`} stroke="currentColor" strokeWidth="1.4" />)}
  </svg>;
}
function Seal() {
  return <svg viewBox="0 0 90 90" fill="none" aria-hidden="true"><path d="M15 75V36L45 13l30 23v39M25 75V40l20-15 20 15v35M35 75V46l10-9 10 9v29" stroke="currentColor" strokeWidth="1.3" /><path d="M5 76h80M15 82h60" stroke="currentColor" /></svg>;
}
function Invitation({ kind = 'lapis' }: { kind?: string }) {
  return <div className={`${s['card']} ${kind === 'tile' ? s['tile'] : kind === 'clay' ? s['clay'] : ''}`}>
    <Seal /><small>بكل الود، ندعوكم لمشاركتنا الفرح</small>
    <h3>تالا<span className={s['amp']}>&</span>آدم</h3>
    <p>الجمعة · ١٨ حزيران ٢٠٢٧<br />الساعة الثامنة مساءً<br />دار النهر · بغداد</p>
    <span className={s['signature']}>QIRA</span>
  </div>;
}

export function BrandConcept() {
  const [selected, setSelected] = useState(0);
  const [name, setName] = useState('');
  const [response, setResponse] = useState<'yes' | 'no'>('yes');
  const [companions, setCompanions] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const active = concepts[selected] ?? concepts[0];
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (name.trim()) setSubmitted(true); }
  return <div className={s['page']} dir="rtl">
    <div className={s['wrap']}>
      <header className={s['header']}>
        <div><span className={s['wordmark']} dir="ltr">QIRA</span><span className={s['logoNote']}>موضع الشعار الأصلي · بانتظار الملف</span></div>
        <nav className={s['nav']} aria-label="أقسام التصور البصري"><a href="#identity">الهوية</a><a href="#collection">الدعوات</a><a href="#experience">التجربة</a><span className={s['badge']}>تصوّر بصري مستقل — ٠١</span></nav>
      </header>
      <main>
        <section className={s['hero']}>
          <div><p className={s['kicker']}>قِرى / فصل بصري جديد</p><h1>من أرض الحكايات،<br /><em>تبدأ دعوتكما.</em></h1><p className={s['copy']}>أصالة لا تحتاج إلى ضجيج. نقرأ ذاكرة الرافدين بلغة معاصرة، ونمنح الفرح مساحة هادئة، شخصية، وتليق بمن نحب.</p><div className={s['buttons']}><a className={s['button']} href="#collection">اكتشف المجموعة <ArrowLeft size={16} /></a><a className={`${s['button']} ${s['outline']}`} href="#identity">داخل الهوية</a></div></div>
          <div className={s['heroArt']}><div className={s['heroPattern']}><Motif /></div><div className={s['backcard']} /><Invitation /><span className={s['artLabel']} dir="ltr">MESOPOTAMIA, REIMAGINED.</span></div>
        </section>
        <div className={s['footnote']}><span>دعوتك.. بكرم من أصالتنا</span><span>دراسة تصميمية · ليست خدمة طلب أو دعوة منشورة</span><span dir="ltr">QIRA / DESIGN EXPLORATION</span></div>
        <section id="identity" className={s['section']}>
          <div className={s['sectionHead']}><div><p className={s['kicker']}>01 / لغة اللون</p><h2>عمق الأرض.<br />وخفة الماء.</h2></div><p>لازورد يضبط الإيقاع، فيروز يضيء التفاصيل، وطين يمنحها إنسانيتها. لوحة باردة ومتزنة تستلهم الآجر المزجّج وحجر النهر، بعيداً عن الذهب والزخرفة الصاخبة.</p></div>
          <div className={s['palette']}>{swatches.map(color => <article className={s['swatch']} key={color.name}><div className={s['swatchColor']} style={{ background: color.color }} /><h3>{color.name}</h3><small dir="ltr">{color.hex}</small></article>)}</div>
          <div className={s['typeGrid']}><div><span className={s['caption']}>الحروف / صوت الهوية</span><div className={s['typeDisplay']}>دعوتك.. بكرم من أصالتنا</div><p className={s['caption']}>نسخ عربي للأثر العاطفي · كوفي عربي للتفاصيل</p></div><div><span className={s['caption']}>وضوحٌ لا يزاحم الجمال</span><p className={s['typeBody']}>من أول سطر إلى آخر تفصيل، تتنفس الكلمات في مساحتها. عناوين ذات إيقاع رشيق، ونصوص واضحة تقرّب الحكاية إلى ضيوفها.</p><span className={s['wordmark']} dir="ltr">A story, quietly told.</span></div></div>
        </section>
        <section className={s['section']}>
          <div className={s['sectionHead']}><div><p className={s['kicker']}>02 / ذاكرة تتحول إلى إيقاع</p><h2>أثرٌ عراقي،<br />بلا اقتباس حرفي.</h2></div><p>نقوش تجريدية أصلية: درجات تذكّر بالنحت الرافديني، شبكة تتردد كالبلاط المزجّج، وأقواس تحمل إيقاع العمارة العباسية. ليست محاكاة لمعلم بعينه.</p></div>
          <div className={s['motifs']}>{([{ variant:'relief', title:'طبقات الأثر', copy:'خطوط متدرجة، تختزل الذاكرة في حركة.' },{ variant:'tile', title:'شبكة الضوء', copy:'هندسة متوازنة، تتسع للفراغ واللون.' },{ variant:'arches', title:'إيقاع الديوان', copy:'تكرار معماري هادئ، يحتضن ولا يطغى.' }] as const).map(item => <article className={s['motifItem']} key={item.variant}><div className={s['motif']}><Motif variant={item.variant} /></div><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
        </section>
        <section id="collection" className={s['section']}>
          <div className={s['sectionHead']}><div><p className={s['kicker']}>03 / مجموعة الدعوات</p><h2>ثلاث نبرات.<br />روح واحدة.</h2></div><p>قوالب تصوّرية لتجربة الهوية، لا منتجات للبيع. اختَر أحدها لتراه كاملاً في تجربة الدعوة أدناه.</p></div>
          <div className={s['templates']}>{concepts.map((item,index) => <article key={item.name}><div className={s['templateStage']}><Invitation kind={item.kind} /></div><div className={s['templateInfo']}><div><h3>{item.name}</h3><span className={s['caption']}>{item.description}</span></div><button onClick={() => { setSelected(index); setSubmitted(false); document.getElementById('experience')?.scrollIntoView({ behavior:'smooth' }); }} aria-label={`معاينة ${item.name}`}>معاينة <ArrowLeft size={15} /></button></div></article>)}</div>
        </section>
      </main>
    </div>
    <section id="experience" className={s['previewSection']}>
      <div className={s['wrap']}><div className={s['sectionHead']}><div><p className={s['kicker']}>04 / من الهوية إلى اللحظة</p><h2>حضوركم،<br />أجمل تفاصيل الحكاية.</h2></div><p>حدث خيالي بالكامل: تالا وآدم، ١٨ حزيران ٢٠٢٧، دار النهر في بغداد. الأسماء والمكان والتاريخ لأغراض المعاينة فقط.</p></div>
        <div className={s['previewGrid']}><div className={s['invitationStage']} aria-label={`دعوة كاملة — ${active.name}`}><Invitation kind={active.kind} /></div><div className={s['demo']}><span className={s['caption']}>RSVP / تجربة محلية فقط</span><h3>هل تشاركنا الفرح؟</h3><p>جرّب تأكيد الحضور أو الاعتذار. لا تُرسل بياناتك، ولا تُحفظ بعد تحديث الصفحة، ولا يؤكد هذا النموذج حضوراً فعلياً.</p>
          {submitted ? <div className={s['result']} role="status"><Check size={24} /><h4>{response === 'yes' ? 'يسعدنا حضورك،' : 'شكراً لإخبارنا،'} {name.trim()}</h4><p>{response === 'yes' ? `تم عرض تأكيد تجريبي مع ${companions} مرافقين.` : 'تم عرض اعتذار تجريبي عن الحضور.'}</p><p>هذه نتيجة محلية فقط — لم تُرسل أي بيانات.</p><button onClick={() => setSubmitted(false)}>تعديل الرد التجريبي <ArrowLeft size={14} /></button></div> : <form className={s['form']} onSubmit={submit}>
            <label htmlFor="concept-name">اسم الضيف التجريبي</label><ClientOnly fallback={<div style={{ height: 51 }} aria-hidden="true" />}><input id="concept-name" value={name} onChange={e => setName(e.target.value)} required maxLength={80} placeholder="اكتب اسماً للتجربة" autoComplete="off" /></ClientOnly>
            <label>ردّك على الدعوة</label><div className={s['choices']}><button type="button" aria-pressed={response==='yes'} onClick={() => setResponse('yes')}>سأحضر بكل سرور</button><button type="button" aria-pressed={response==='no'} onClick={() => { setResponse('no'); setCompanions(0); }}>أعتذر عن الحضور</button></div>
            {response==='yes' && <><label>المرافقون · حد تجريبي: شخصان</label><div className={s['counter']}><span>عدد المرافقين</span><div><button type="button" aria-label="تقليل المرافقين" disabled={companions===0} onClick={() => setCompanions(v => Math.max(0,v-1))}><Minus size={14} /></button><span data-testid="companion-count">{companions}</span><button type="button" aria-label="زيادة المرافقين" disabled={companions===2} onClick={() => setCompanions(v => Math.min(2,v+1))}><Plus size={14} /></button></div></div></>}
            <button className={`${s['button']} ${s['submit']}`} type="submit">عرض الرد التجريبي <ArrowLeft size={16} /></button><p className={s['notice']}>تفاعل في ذاكرة الصفحة فقط · لا اتصال بأي خدمة</p>
          </form>}
        </div></div>
      </div>
    </section>
    <div className={s['wrap']}><footer className={s['footer']}><div><span className={s['wordmark']} dir="ltr">QIRA</span><p>دعوتك.. بكرم من أصالتنا</p></div><p>تصوّر بصري مستقل · جميع تفاصيل المناسبة خيالية<br />الشعار الأصلي غير متاح في الملفات الحالية، ولم يُعد رسمه أو تلوينه.</p><span className={s['caption']} dir="ltr">HERITAGE, WITH ROOM TO BREATHE.</span></footer></div>
  </div>;
}
