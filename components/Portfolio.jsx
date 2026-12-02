'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { DATA as D } from '../lib/data';
import IntroCover from './IntroCover';

/* ---------------- Ikon ---------------- */
const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const Ic = {
  download: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M4 20h16" /></svg>,
  mail: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7.5 9 6 9-6" /></svg>,
  phone: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v4a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 3 5.2 2 2 0 0 1 5 3z" /></svg>,
  pin: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>,
  arrow: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>,
  left: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg>,
  up: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></svg>,
  ext: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></svg>,
  link: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" /></svg>,
  menu: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>,
  close: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="m6 6 12 12" /><path d="M18 6 6 18" /></svg>,
  sun: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" /></svg>,
  moon: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>,
  star: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.6l1.1-6L3.4 9.4l6-.8z" /></svg>,
  cap: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="m12 4 10 5-10 5L2 9z" /><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" /></svg>,
  spark: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>,
  users: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="9" cy="8" r="3.4" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 5.2a3.4 3.4 0 0 1 0 6.6" /><path d="M18 14.4A6.5 6.5 0 0 1 21.5 20" /></svg>,
  megaphone: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M4 10v4a2 2 0 0 0 2 2h2l8 4V4L8 8H6a2 2 0 0 0-2 2z" /><path d="M19 9a3.5 3.5 0 0 1 0 6" /></svg>,
  map: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="m9 4 6 2.5L21 4v14l-6 2.5L9 18l-6 2.5V6z" /><path d="M9 4v14M15 6.5v14" /></svg>,
  globe: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" /></svg>,
  book: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5z" /></svg>,
  linkedin: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.4 8.75 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2.01 0-2.32 1.57-2.32 3.2V21H9z" /></svg>,
  github: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>,
  instagram: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg>,
  id: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="8" r="3.4" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>,
  route: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="6" cy="6" r="2.4" /><circle cx="18" cy="18" r="2.4" /><path d="M6 8.4V14a4 4 0 0 0 4 4h4" /></svg>,
  briefcase: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><rect x="3" y="7" width="18" height="13" rx="2.4" /><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" /></svg>,
  layers: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></svg>,
  palette: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 21a9 9 0 1 1 0-18 8 8 0 0 1 8 8c0 2-1.2 3-3 3h-2a1.6 1.6 0 0 0-1 2.8c.5.5.3 1.6-.6 2A4 4 0 0 1 12 21z" /><circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none" /><circle cx="10.5" cy="7" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none" /></svg>,
  award: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="9" r="5.2" /><path d="m8.5 13.5-1.7 6.2L12 17l5.2 2.7-1.7-6.2" /></svg>,
  trophy: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 5H5a3 3 0 0 0 3 4M16 5h3a3 3 0 0 1-3 4" /><path d="M12 13v3M9 20h6M10 16h4v4h-4z" /></svg>,
  camera: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13.5" r="3.4" /></svg>,
  contact: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 10h6M9 14h4" /></svg>,
  next: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.8 15.2L9.6 8.6v8.1H8.2V7.2h1.6l6.2 8.6V7.2h1.4v10z"/></svg>,
  react: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="10" ry="4.2" /><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" /></svg>,
  css: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M5 3h14l-1.3 15L12 20l-5.7-2L5 3z" /><path d="M8 7h8l-.3 3.5H9.8L10 13l2 .6 2-.6.2-2" /></svg>,
  vercel: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2 2 20h20z" /></svg>,
  chevron: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="m6 9 6 6 6-6" /></svg>,
  shield: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 3 5 6v5.5c0 4.3 2.9 7.9 7 9.5 4.1-1.6 7-5.2 7-9.5V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>,
  headset: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.6" /><rect x="17" y="14" width="4" height="6" rx="1.6" /></svg>,
  clock: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  grid: (p) => <svg viewBox="0 0 24 24" {...s} {...p}><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" /></svg>,
};

const GRAD = [
  'linear-gradient(140deg,#2563eb,#6aa3ff)',
  'linear-gradient(140deg,#1746a2,#4f8cf5)',
  'linear-gradient(140deg,#f5a524,#ffd76a)',
  'linear-gradient(140deg,#0e7490,#3fc0d8)',
  'linear-gradient(140deg,#4338ca,#8b8ff5)',
  'linear-gradient(140deg,#b45309,#ffc93c)',
];

/* ---------------- Potongan kecil ---------------- */
const Photo = ({ src, alt, className }) =>
  src ? <img className={className} src={src} alt={alt} loading="lazy" />
      : <div className={className + ' ph'}>Photo slot<br />{alt}</div>;

const Ticks = ({ items }) => <ul className="ticks">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
const Tags = ({ items }) => !items?.length ? null : <div className="tags">{items.map((t, i) => <span className="tag" key={i}>{t}</span>)}</div>;

const SecHead = ({ eyebrow, title, sub }) => (
  <div className="sec-head rv">
    <span className="eyebrow"><Ic.spark style={{ width: 13, height: 13 }} />{eyebrow}</span>
    <h2>{title}</h2>
    {sub && <p>{sub}</p>}
  </div>
);

const pad = (n) => String(n).padStart(2, '0');

function useRow() {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2 });
  }, []);
  useEffect(() => { sync(); }, [sync]);
  const move = (dir) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 18 : 300;
    el.scrollBy({ left: step * dir, behavior: 'smooth' });
  };
  return { ref, edge, sync, move };
}

const RowCtl = ({ row }) => (
  <div className="rowctl rv">
    <button className="iconbtn" aria-label="Scroll left" disabled={row.edge.start} onClick={() => row.move(-1)}><Ic.left /></button>
    <button className="iconbtn" aria-label="Scroll right" disabled={row.edge.end} onClick={() => row.move(1)}><Ic.arrow /></button>
  </div>
);

const Records = ({ id, eyebrow, title, sub, list, kind, row, onOpen }) => (
  <section id={id}>
    <div className="sec-top">
      <SecHead eyebrow={eyebrow} title={title} sub={sub} />
      <RowCtl row={row} />
    </div>
    <div className="railrow" ref={row.ref} onScroll={row.sync}>
      {list.map((c, i) => (
        <button className="record rv" key={c.title} onClick={() => onOpen({ kind, index: i })}>
          {c.img ? <img className="rec-img" src={c.img} alt={c.title} loading="lazy" /> : <div className="rec-img ph">Photo slot</div>}
          <div className="rec-body">
            <span className="rec-date">{c.date}</span>
            <h3>{c.title}</h3>
            <span className="rec-sub">{c.issuer}</span>
            <span className="rec-more">View details<Ic.arrow /></span>
          </div>
        </button>
      ))}
    </div>
  </section>
);

const LinkCard = ({ item, index, kindLabel }) => {
  const kind = item.kind || kindLabel;
  const url = item.link || item.linkLabel || 'Link coming soon';
  const inner = (
    <>
      <div className="lc-label"><span><Ic.link />Link</span><span>{item.year}</span></div>
      <div className="lc-media">
        {item.preview
          ? <img src={item.preview} alt={item.title} loading="lazy" />
          : <div className="lc-fallback" style={{ background: GRAD[index % GRAD.length] }}>
              <span><b>{item.title}</b><small>{kind}</small></span>
            </div>}
      </div>
      <div className="lc-body">
        <span className="lc-title">{kind.toUpperCase()}</span>
        <span className="lc-url">{url}</span>
        <p className="lc-desc">{item.title}</p>
        <p className="lc-note">{item.desc}</p>
        {item.stack && <div className="lc-tags">{item.stack.map((t) => <span className="tag" key={t}>{t}</span>)}</div>}
      </div>
    </>
  );
  return item.link
    ? <a className="linkcard rv" href={item.link} target="_blank" rel="noopener noreferrer">{inner}</a>
    : <div className="linkcard rv">{inner}</div>;
};

/* Kartu daftar proyek */
const ProjectCard = ({ item, index, onOpen }) => (
  <button className="proj-card proj-in" style={{ '--i': index }} onClick={onOpen}>
    <div className="proj-media">
      {item.preview
        ? <img src={item.preview} alt={item.title} loading="lazy" />
        : <div className="proj-fallback" style={{ background: GRAD[index % GRAD.length] }} />}
      {item.year && <span className="proj-year">{item.year}</span>}
    </div>
    <div className="proj-body">
      <h3>{item.title}</h3>
      {item.stack && (
        <div className="proj-tags">
          {item.stack.slice(0, 3).map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
      )}
      <span className="proj-more">View details <Ic.arrow /></span>
    </div>
  </button>
);

/* Kartu karya desain grafis */
const DesignCard = ({ item, onOpen }) => (
  <button className="design-card rv" onClick={onOpen}>
    <div className="design-img-wrap">
      {item.img
        ? <img className="design-img" src={item.img} alt={item.title} loading="lazy" />
        : <div className="design-img ph">Photo slot<br />{item.title}</div>}
    </div>
    <div className="design-overlay">
      <span className="design-cat">{item.category}</span>
      <h3>{item.title}</h3>
    </div>
  </button>
);

/* Kartu video - embed YouTube / Instagram */
const VideoCard = ({ item }) => {
  const vertical = item.category === 'Reels' || item.category === 'Short Movie';

  useEffect(() => {
    if (item.platform === 'instagram' && window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, [item]);

  return (
    <div className="video-card rv">
      <div className={'video-frame' + (vertical ? ' vertical' : '')}>
        {item.platform === 'youtube' && (
          <iframe
            src={`https://www.youtube.com/embed/${item.embedId}`}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
        {item.platform === 'instagram' && (
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={item.embedUrl}
            data-instgrm-version="14"
            style={{ width: '100%', margin: 0 }}
          />
        )}
      </div>
      <div className="video-meta">
        <span className="video-cat">{item.category}</span>
        <h3>{item.title}</h3>
        <span className="video-year">{item.year}</span>
      </div>
    </div>
  );
};

/* foto gulir */
const MarqueeRow = ({ label, items, slow }) => {
  const loop = items.concat(items); 
  return (
    <div className={'marquee-row' + (slow ? ' slow' : '')}>
      <div className="marquee-row-label"><span className="dot2" />{label}</div>
      <div className="marquee-viewport">
        <div className="marquee-track">
          {loop.map((it, i) => (
            <figure className="marquee-card" key={i}>
              <Photo src={it.img} alt={it.caption} className="mq-img" />
              <figcaption>{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};

const PhoneRow = ({ encoded }) => {
  const open = () => {
    try {
      const num = atob(encoded);
      window.open('https://wa.me/' + num, '_blank', 'noopener,noreferrer');
    } catch {}
  };

  return (
    <button type="button" className="link-row" onClick={open}>
      <span className="ic-wrap"><Ic.phone className="ic" /></span>
      <span>
        <b>WhatsApp</b>
        <span>Chat via WhatsApp</span>
      </span>
      <span className="arw"><Ic.arrow style={{ width: 16, height: 16 }} /></span>
    </button>
  );
};

/* tools bergulir otomatis */
const ToolMarqueeRow = ({ category, reverse }) => {
  const loop = category.tools.concat(category.tools); 
  return (
    <div className="tools-row">
      <div className="tools-row-label"><span className="dot2" />{category.name}</div>
      <div className="tools-viewport">
        <div className={'tools-track' + (reverse ? ' reverse' : '')}>
          {loop.map((t, i) => (
            <span className="tool-pill" key={i}>
              <span className="tool-pill-logo">
                {t.img
                  ? <img src={t.img} alt={t.name} />
                  : <span style={{ background: t.color, width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>{t.short}</span>}
              </span>
              <span className="tool-pill-name">{t.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

function CvSelector({ options, updated, variant = 'btn-solid', label = 'Download CV', onPick, maxVisible = 5 }) {
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const panelId = useId();
  const listId = panelId + '-list';

  const hasMore = options.length > maxVisible;
  const hiddenCount = options.length - maxVisible;
  const shown = hasMore && !showAll ? options.slice(0, maxVisible) : options;

  
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => setShowAll(false), 260);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!showAll) return;
    const list = listRef.current;
    const firstExtra = list?.children[maxVisible];
    if (list && firstExtra) list.scrollTo({ top: firstExtra.offsetTop - 6, behavior: 'smooth' });
  }, [showAll, maxVisible]);

  return (
    <div className="cv-select" ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className={'btn cv-trigger ' + variant}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <Ic.download />{label}<Ic.chevron className="cv-chev" />
      </button>

      <div id={panelId} className="cv-panel" data-open={String(open)} role="group" aria-label="Choose a CV version">
        <div className="cv-head">Choose the version that fits the role</div>

        <ul id={listId} ref={listRef} className={'cv-list' + (showAll ? ' scrollable' : '')}>
          {shown.map((o, i) => {
            const I = Ic[o.icon] || Ic.id;
            return (
              <li key={o.key} className={i >= maxVisible ? 'cv-extra' : undefined}>
                <a
                  className="cv-opt"
                  href={o.href}
                  download={o.name}
                  onClick={() => { onPick?.(o); setOpen(false); }}
                >
                  <span className="cv-ic"><I /></span>
                  <span className="cv-txt"><b>{o.label}</b><small>{o.desc}</small></span>
                  <span className="cv-dl"><Ic.download />PDF</span>
                </a>
              </li>
            );
          })}
        </ul>

        {hasMore && (
          <button
            type="button"
            className="cv-more"
            aria-expanded={showAll}
            aria-controls={listId}
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? 'Show less' : `Show ${hiddenCount} more`}
            <Ic.chevron />
          </button>
        )}

        <div className="cv-foot"><Ic.clock />Last updated: {updated}</div>
      </div>
    </div>
  );
}

const FILES = {
  portfolio: { href: '/files/Portofolio-Wahyu.pdf', name: 'Portofolio - Wahyu Kelvin Sihite.pdf' },
};
const DownloadBtn = ({ which, variant, onDownload, children }) => (
  <a className={'btn ' + (variant || '')} href={FILES[which].href} download={FILES[which].name}
     onClick={() => onDownload?.(FILES[which])}>
    <Ic.download />{children}
  </a>
);

function Typewriter({ words }) {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(words[0]); return; }
    let w = 0, c = 0, del = false, timer;
    const step = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setTyped(word.slice(0, c));
      let wait = del ? 34 : 62;
      if (!del && c === word.length) { del = true; wait = 1500; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 260; }
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, [words]);

  return <><span>{typed}</span><span className="caret" /></>;
}

const QUICK_TABS = [
  { id: 'profil', label: 'Profile', icon: 'id' },
  { id: 'pengalaman', label: 'Experience', icon: 'briefcase' },
  { id: 'proyek', label: 'Projects', icon: 'layers' },
  { id: 'kontak', label: 'Contact', icon: 'mail' },
];

/* ---------------- Halaman ---------------- */
export default function Portfolio() {
  const p = D.profile;
  const [theme, setTheme] = useState('light');
  const [menu, setMenu] = useState(false);
  const [activeId, setActiveId] = useState('profil');
  const navLock = useRef(0);
  const tabbarRef = useRef(null);
  const tabDragRef = useRef({ glowIdx: 0, pick: () => {} });
  const [tab, setTab] = useState(0);
  const [creativeTab, setCreativeTab] = useState(0);
  const [designExpanded, setDesignExpanded] = useState(false);
  const [videoExpanded, setVideoExpanded] = useState(false);
  const PREVIEW_COUNT = 5; 
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const [showTop, setShowTop] = useState(false);
  const barRef = useRef(null);
  const toastT = useRef(null);
  const [cover, setCover] = useState(true);
  const [coverClosing, setCoverClosing] = useState(false);

  useEffect(() => {
    document.body.style.overflow = (cover || modal) ? 'hidden' : '';
  }, [cover, modal]);

  const handleStart = () => {
    setCoverClosing(true);
    setTimeout(() => setCover(false), 480);
  };

  const [projectExpanded, setProjectExpanded] = useState(false);
  const [paperExpanded, setPaperExpanded] = useState(false);
  const PROJECT_PREVIEW_COUNT = 5; 
  const PAPER_PREVIEW_COUNT = 3;
  const [projectFilter, setProjectFilter] = useState(D.projectFilters[0]);

  const orgRow = useRow();
  const certRow = useRow();
  const achRow = useRow();

  useEffect(() => {
    const saved = (() => { try { return localStorage.getItem('wks-theme'); } catch { return null; } })();
    setTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('wks-theme', theme); } catch {}
  }, [theme]);

  // useEffect(() => {
  //   const words = p.typed?.length ? p.typed : p.roles;
  //   if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(words[0]); return; }
  //   let w = 0, c = 0, del = false, timer;
  //   const step = () => {
  //     const word = words[w];
  //     c += del ? -1 : 1;
  //     setTyped(word.slice(0, c));
  //     let wait = del ? 34 : 62;
  //     if (!del && c === word.length) { del = true; wait = 1500; }
  //     else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 260; }
  //     timer = setTimeout(step, wait);
  //   };
  //   timer = setTimeout(step, 400);
  //   return () => clearTimeout(timer);
  // }, [p]);

  useEffect(() => {
    const existing = document.querySelector('script[src="//www.instagram.com/embed.js"]');
    if (existing) {
      if (window.instgrm) window.instgrm.Embeds.process();
      return;
    }
    const script = document.createElement('script');
    script.src = '//www.instagram.com/embed.js';
    script.async = true;
    script.onload = () => window.instgrm && window.instgrm.Embeds.process();
    document.body.appendChild(script);
  }, []);

     /* Reveal, progress bar, scrollspy, progress baca, tab bar mini */
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('[data-bar]').forEach((b) => { b.style.width = b.dataset.bar + '%'; });
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    const revealVisible = () => {
      document.querySelectorAll('.rv:not(.in)').forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          n.classList.add('in');
          n.querySelectorAll('[data-bar]').forEach((b) => { b.style.width = b.dataset.bar + '%'; });
        }
      });
    };

    document.querySelectorAll('.rv').forEach((n) => io.observe(n));
    revealVisible();
    const t1 = setTimeout(revealVisible, 100);
    const t2 = setTimeout(revealVisible, 300);
    const t3 = setTimeout(revealVisible, 800);
    const t4 = setTimeout(revealVisible, 1500);
    window.addEventListener('load', revealVisible);

    const links = Array.from(document.querySelectorAll('.rail-nav a'));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false'));
        if (Date.now() >= navLock.current) setActiveId(en.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach((sec) => spy.observe(sec));

    /* Tab bar: mengecil saat scroll turun, membesar saat scroll naik (tanpa render ulang React) */
    let lastY = Math.max(0, window.scrollY);
    let anchorY = lastY;
    let dir = 0;
    const trackBar = (y) => {
      const bar = tabbarRef.current;
      if (!bar) return;
      if (Date.now() < navLock.current) { lastY = y; anchorY = y; return; }  // abaikan scroll akibat klik menu
      const d = y - lastY;
      if (d === 0) return;
      const nd = d > 0 ? 1 : -1;
      if (nd !== dir) { dir = nd; anchorY = lastY; }
      lastY = y;
      const travelled = Math.abs(y - anchorY);
      if (y < 80) bar.classList.remove('mini');
      else if (dir > 0 && travelled > 28) bar.classList.add('mini');
      else if (dir < 0 && travelled > 14) bar.classList.remove('mini');
    };

    const onScroll = () => {
      const h = document.documentElement;
      const y = Math.max(0, h.scrollTop);
      const pct = y / Math.max(1, h.scrollHeight - h.clientHeight);
      if (barRef.current) barRef.current.style.width = (pct * 100).toFixed(2) + '%';
      setShowTop(y > 700);
      revealVisible();
      trackBar(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    requestAnimationFrame(() => document.body.classList.add('ready'));
    setTimeout(() => document.documentElement.classList.add('smooth-ready'), 500);

    return () => {
      io.disconnect();
      spy.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', revealVisible);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  useEffect(() => {
    const nav = tabbarRef.current;
    if (!nav) return;

    const COLS = QUICK_TABS.length + 1;  
    const MAX_IDX = COLS - 1;             
    const items = Array.from(nav.querySelectorAll('.tab-item'));
    const markPeek = (i) => items.forEach((el, k) => el.classList.toggle('peek', k === i));

    let drag = null;
    let suppressClick = false;

    /* efek bubble */
    const tick = () => {
      if (!drag) return;
      drag.stretch *= 0.86;
      nav.style.setProperty('--stretch', drag.stretch.toFixed(3));
      drag.raf = requestAnimationFrame(tick);
    };

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const r = nav.getBoundingClientRect();
      const slotW = (r.width - 12) / COLS;
      const left = r.left + 6;
      const idx = tabDragRef.current.glowIdx;
      const center = left + (idx + 0.5) * slotW;
      if (Math.abs(e.clientX - center) > slotW / 2) return;   // hanya aktif bila menekan bubble
      drag = {
        id: e.pointerId, startX: e.clientX, lastX: e.clientX, grab: e.clientX - center,
        left, slotW, hover: idx, moved: false, stretch: 0, raf: 0,
      };
      nav.classList.add('pressing');
    };

    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.startX) < 5) return;   // di bawah 5px dianggap tap
        drag.moved = true;
        try { nav.setPointerCapture(e.pointerId); } catch {}
        nav.classList.add('dragging');
        markPeek(drag.hover);
        drag.raf = requestAnimationFrame(tick);
      }
      const maxLeft = drag.slotW * MAX_IDX;
      let x = e.clientX - drag.grab - drag.slotW / 2 - drag.left;
      x = Math.max(0, Math.min(maxLeft, x));
      drag.stretch = Math.min(1, drag.stretch + Math.abs(e.clientX - drag.lastX) / 16);
      drag.lastX = e.clientX;
      nav.style.setProperty('--gx', x + 'px');
      const hover = Math.round(x / drag.slotW);
      if (hover !== drag.hover) { drag.hover = hover; markPeek(hover); }
    };

    const finish = (e, commit) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      drag = null;
      cancelAnimationFrame(d.raf);
      nav.classList.remove('pressing', 'dragging');
      nav.style.removeProperty('--stretch');
      markPeek(-1);
      try { nav.releasePointerCapture(d.id); } catch {}
      if (!d.moved) return;   // tap biasa: biarkan klik normal bekerja

      suppressClick = true;   // cegah klik "hantu" setelah geser
      setTimeout(() => { suppressClick = false; }, 80);

      const current = tabDragRef.current.glowIdx;
      const target = commit ? d.hover : current;
      nav.style.setProperty('--i', String(target));
      nav.style.removeProperty('--gx');
      if (target !== current) tabDragRef.current.pick(target);
    };
    const onUp = (e) => finish(e, true);
    const onCancel = (e) => finish(e, false);

    const onClickCapture = (e) => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); } };
    const onDragStart = (e) => e.preventDefault();
    const onContextMenu = (e) => e.preventDefault();
    const onTouchMove = (e) => { if (drag && drag.moved && e.cancelable) e.preventDefault(); };

    nav.addEventListener('pointerdown', onDown);
    nav.addEventListener('pointermove', onMove);
    nav.addEventListener('click', onClickCapture, true);
    nav.addEventListener('dragstart', onDragStart);
    nav.addEventListener('contextmenu', onContextMenu);
    nav.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);

    return () => {
      if (drag) cancelAnimationFrame(drag.raf);
      nav.removeEventListener('pointerdown', onDown);
      nav.removeEventListener('pointermove', onMove);
      nav.removeEventListener('click', onClickCapture, true);
      nav.removeEventListener('dragstart', onDragStart);
      nav.removeEventListener('contextmenu', onContextMenu);
      nav.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setModal(null); setMenu(false); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const say = (msg) => {
    setToast(msg);
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(''), 3600);
  };

  const modalData = () => {
    if (!modal) return null;
    if (modal.kind === 'exp') {
      const e = D.experience[modal.index];
      return { img: e.img, alt: e.org, date: `${e.when} · ${e.place}`, title: e.role, sub: e.org, body: e.teaser, points: e.points, tags: e.tags };
    }
    if (modal.kind === 'org') {
      const o = D.organizations[modal.index];
      return { img: o.img, alt: o.caption, date: o.year, title: o.title, sub: o.org, body: o.body, points: o.points, chain: o.chain, tags: o.tags };
    }
    if (modal.kind === 'design') {
      const g = D.graphicWorks[modal.index];
      return { img: g.img, alt: g.title, date: g.year, title: g.title, sub: g.category, body: '', tags: g.tools };
    }
    if (modal.kind === 'project') {
      const pr = D.projects[modal.index];
      return {
        img: pr.preview, alt: pr.title, date: pr.year, title: pr.title, sub: pr.kind,
        body: pr.desc, tags: pr.stack, link: pr.link, linkLabel: pr.linkLabel,
        progressLink: pr.progressLink,
      };
    }
    const c = (modal.kind === 'cert' ? D.certificates : D.achievements)[modal.index];
    return { img: c.img, alt: c.title, date: c.date, title: c.title, sub: c.issuer, body: c.desc };
  };
  const m = modalData();

 const quickIdx = QUICK_TABS.findIndex((t) => t.id === activeId);
  const activeIdx = quickIdx === -1 ? QUICK_TABS.length : quickIdx;
  const glowIdx = menu ? QUICK_TABS.length : activeIdx;   // popup terbuka -> indikator pindah ke More
  const goTo = (id) => (e) => {
  e.preventDefault();
  navLock.current = Date.now() + 1200;
  setActiveId(id);
  setMenu(false);
  tabbarRef.current?.classList.remove('mini');
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduce ? 'auto' : 'smooth';
  el.scrollIntoView({ behavior, block: 'start' });

  setTimeout(() => {
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (Math.abs(el.getBoundingClientRect().top - pad) > 24) {
        navLock.current = Date.now() + 700;
        el.scrollIntoView({ behavior, block: 'start' });
      }
    }, 1000);
  };

  tabDragRef.current = {
    glowIdx,
    pick: (idx) => {
      if (idx < QUICK_TABS.length) goTo(QUICK_TABS[idx].id)({ preventDefault() {} });
      else setMenu(true);
    },
  };

  const NAV_MAP = Object.fromEntries(D.nav.map(([id, label, icon]) => [id, { id, label, icon }]));

  const MORE_GROUPS = [
    ['perjalanan', 'organisasi', 'publikasi', 'keahlian', 'sertifikasi', 'penghargaan', 'aktivitas', 'dokumentasi', 'kreatif'],
  ];

  const ALL_PROJECTS = D.projectFilters[0];
  const projectChips = D.projectFilters.filter(
    (f, i) => i === 0 || D.projects.some((pr) => pr.categories?.includes(f))
  );
  const filteredProjects = D.projects
    .map((pr, idx) => ({ pr, idx }))  
    .filter(({ pr }) => projectFilter === ALL_PROJECTS || pr.categories?.includes(projectFilter));
  const visibleProjects = projectExpanded
    ? filteredProjects
    : filteredProjects.slice(0, PROJECT_PREVIEW_COUNT);

  // const Records = ({ id, eyebrow, title, sub, list, kind, row }) => (
  //   <section id={id}>
  //     <div className="sec-top">
  //       <SecHead eyebrow={eyebrow} title={title} sub={sub} />
  //       <RowCtl row={row} />
  //     </div>
  //     <div className="railrow" ref={row.ref} onScroll={row.sync}>
  //       {list.map((c, i) => (
  //         <button className="record rv" key={c.title} onClick={() => setModal({ kind, index: i })}>
  //           {c.img ? <img className="rec-img" src={c.img} alt={c.title} loading="lazy" /> : <div className="rec-img ph">Slot foto</div>}
  //           <div className="rec-body">
  //             <span className="rec-date">{c.date}</span>
  //             <h3>{c.title}</h3>
  //             <span className="rec-sub">{c.issuer}</span>
  //             <span className="rec-more">Lihat detail <Ic.arrow /></span>
  //           </div>
  //         </button>
  //       ))}
  //     </div>
  //   </section>
  // );

  return (
    <>
      {cover && <IntroCover closing={coverClosing} onStart={handleStart} />}

      <div className="readbar" ref={barRef} />

      <div className="topbar">
        <b>{p.name}</b>
        <div className="tb-actions">
          <button className="iconbtn" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Ic.sun /> : <Ic.moon />}
          </button>
          
        </div>
      </div>

      <div className="layout">
        <aside className="rail">
          <div className="rail-inner">
            <div className="rail-mark">
              {/* <span className="sigil">{p.initials}</span> */}
              <span><b>{p.name}</b><span>{p.headline}</span></span>
            </div>
            <ul className="rail-nav">
              {D.nav.map(([id, label, icon]) => {
                const I = Ic[icon] || Ic.spark;
                return (
                  <li key={id}><a href={'#' + id}><I className="nav-ic" /><span>{label}</span></a></li>
                );
              })}
            </ul>
            <div className="rail-foot">
              <button className="iconbtn" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                {theme === 'dark' ? <Ic.sun /> : <Ic.moon />}
              </button>
              <a className="iconbtn" href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Ic.linkedin /></a>
              <a className="iconbtn" href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Ic.github /></a>
              {/* <a className="iconbtn" href={p.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Ic.instagram /></a> */}
              <a className="iconbtn" href={'mailto:' + p.email} aria-label="Email"><Ic.mail /></a>
            </div>
          </div>
        </aside>

        <main className="wrap">
          {/* Hero */}
          <header className="hero">
            <div className="blobs"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /></div>
            <div className="hero-grid">
              <div>
                <span className="pill"><i className="dot" /> Open to work </span>
                <h1>
                  <span className="ln"><span>{p.firstName}</span></span>
                  <span className="ln"><span><em>{p.lastName}</em></span></span>
                </h1>
                <div className="type-wrap"><Typewriter words={p.typed?.length ? p.typed : p.roles} /></div>
                <p className="hero-lede">{p.lede}</p>
                <div className="hero-actions">
                  <CvSelector
                    options={D.cvOptions}
                    updated={D.cvUpdated}
                    variant="btn-solid"
                    onPick={(o) => say('Downloading CV: ' + o.label)}
                  />
                  <DownloadBtn which="portfolio" variant="btn-yellow"
                              onDownload={(f) => say('Downloading ' + f.name)}>
                    Download Portfolio
                  </DownloadBtn>
                  {/* <a className="btn" href={'mailto:' + p.email}><Ic.mail />Contact Me</a> */}
                  <a className="btn" href={p.linkedin} target="_blank" rel="noopener noreferrer"><Ic.linkedin />LinkedIn</a>
                </div>
              </div>
              <div className="portrait">
                <span className="ring" />
                {p.photoCut ? <img className="cut" src={p.photoCut} alt={p.name} /> : <div className="ph"> Profile photo slot</div>}
                <span className="float-chip c1">
                  <span className="ico" style={{ background: 'linear-gradient(140deg,#2563eb,#6aa3ff)' }}><Ic.cap /></span>
                  <span>Project Manager<small>Information Systems</small></span>
                </span>
                <span className="float-chip c2">
                  <span className="ico" style={{ background: 'linear-gradient(140deg,#f5a524,#ffd76a)', color: '#3a2a05' }}><Ic.star /></span>
                  <span>Quality Assurance<small></small></span>
                </span>
                <span className="float-chip c3">
                  <span className="ico" style={{ background: 'linear-gradient(140deg,#12b981,#5ee0b0)' }}><Ic.megaphone /></span>
                  <span>Business & System Analyst<small></small></span>
                </span>
              </div>
            </div>
            <div className="hero-stats rv">
              {p.stats.map(([big, small]) => <div key={small}><b>{big}</b><small>{small}</small></div>)}
            </div>
          </header>

          {/* Profil */}
          <section id="profil">
            <SecHead eyebrow="Profile" title="Let's get acquainted" sub="Who I am, and the kind of work I'm looking for." />
            <div className="about">
              <div className="panel about-body rv">
                {p.about.map((t, i) => <p key={i}>{t}</p>)}
                <h3 style={{ marginTop: 24 }}>Areas of Interest</h3>
                <div className="interests">{p.interests.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </div>
              <div className="panel tint rv">
                <h3 style={{ marginBottom: 16 }}>Quick Facts</h3>
                <div className="field-list">
                  {p.facts.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}
                </div>
              </div>
            </div>
          </section>

          {/* Perjalanan */}
          <section id="perjalanan">
            <SecHead eyebrow="Education" title="From Samarinda to Yogyakarta" sub="A record of education, achievements, and coursework that shaped the way I work." />
            <div className="tl">
              {D.journey.map((j) => (
                <article className="tl-item rv" key={j.title}>
                  <div className="tl-card">
                    <span className="tl-year">{j.year}</span>
                    <h3>{j.title}</h3>
                    <div className="tl-org">{j.org}</div>
                    <div className="tl-body with-photo">
                      <div className="tl-photo">
                        <Photo src={j.img} alt={j.caption} className="tl-img" />
                        <span>{j.caption}</span>
                      </div>
                      <div>
                        <p>{j.body}</p>
                        <Ticks items={j.points} />
                        {j.courses && (
                          <>
                            <h4 style={{ margin: '18px 0 8px', fontSize: 13.5 }}>Relevant Courses</h4>
                            <div className="tags" style={{ marginTop: 0 }}>{j.courses.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
                          </>
                        )}
                        <Tags items={j.tags} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Pengalaman */}
          <section id="pengalaman">
          <SecHead eyebrow="Experience" title="Where I learned to work" sub="Click a card to read the details of responsibilities and results." />
          <div className="jobs">
            {D.experience.map((e, i) => (
              <button className="job rv" key={e.role} onClick={() => setModal({ kind: 'exp', index: i })}>
                <div className="job-meta">
                  {e.img
                    ? <img className="job-logo" src={e.img} alt={e.org} loading="lazy" />
                    : <div className="job-logo ph">{e.org?.[0] || '?'}</div>}
                  <span className="job-when">{e.when}</span>
                </div>
                <div>
                  <h3>{e.role}</h3>
                  <div className="job-org">{e.org}</div>
                  <p className="job-teaser">{e.teaser}</p>
                  <Tags items={e.tags} />
                </div>
                <span className="job-go"><Ic.arrow /></span>
              </button>
            ))}
          </div>
        </section>

          {/* Organisasi — timeline horizontal */}
          <section id="organisasi">
            <div className="sec-top">
              <SecHead eyebrow="Organizations" title="Organization Journey" sub="Scroll sideways to follow the sequence. Click a card for activity details." />
              <RowCtl row={orgRow} />
            </div>
            <div className="htl-track" ref={orgRow.ref} onScroll={orgRow.sync}>
              {D.organizations.map((o, i) => {
                const I = Ic[o.icon] || Ic.users;
                return (
                  <div className="htl-step rv" key={o.title + o.year}>
                    <div className="htl-head"><span className="htl-icon"><I /></span><span className="htl-line" /></div>
                    <button className="htl-card" onClick={() => setModal({ kind: 'org', index: i })}>
                      {o.img && <span className="htl-thumb"><img src={o.img} alt={o.caption} loading="lazy" /></span>}
                      <h3>{o.title}</h3>
                      <span className="htl-when">{o.year}</span>
                      <p>{o.org}</p>
                      <span className="htl-more">View details <Ic.arrow /></span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Proyek */}
          <section id="proyek">
            <SecHead eyebrow="Projects" title="What I've built and tested"
                    sub="Filter by focus area, then click a card to see details and its link." />

            <div className="filter-bar" role="group" aria-label="Filter projects by category">
              {projectChips.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={'filter-chip' + (projectFilter === f ? ' active' : '')}
                  aria-pressed={projectFilter === f}
                  onClick={() => { setProjectFilter(f); setProjectExpanded(false); }}
                >
                  {f}
                </button>
              ))}
            </div>
            <p className="filter-count" aria-live="polite">
              Showing {filteredProjects.length} of {D.projects.length} projects
            </p>

            <div className="proj-grid">
              {visibleProjects.map(({ pr, idx }, i) => (
                <ProjectCard key={pr.title} item={pr} index={i}
                            onOpen={() => setModal({ kind: 'project', index: idx })} />
              ))}
            </div>

            {filteredProjects.length > PROJECT_PREVIEW_COUNT && (
              <div className="show-more-wrap">
                <button className="btn" onClick={() => setProjectExpanded((v) => !v)}>
                  {projectExpanded ? 'Show less' : 'See more'}
                </button>
              </div>
            )}
          </section>

          {/* Publikasi */}
          <section id="publikasi">
            <SecHead eyebrow="Publications" title="Articles & Research" sub="Writings and scientific presentations I've worked on." />
            <div className="linkcards">
              {(paperExpanded ? D.papers : D.papers.slice(0, PAPER_PREVIEW_COUNT)).map((pp, i) => (
                <LinkCard key={pp.title} index={i + 2} kindLabel="Article"
                  item={{ kind: pp.kind || 'Article', title: pp.title, desc: pp.desc, year: pp.year, link: pp.link, linkLabel: pp.meta, preview: pp.preview }} />
              ))}
            </div>
            {D.papers.length > PAPER_PREVIEW_COUNT && (
              <div className="show-more-wrap">
                <button className="btn" onClick={() => setPaperExpanded((v) => !v)}>
                  {paperExpanded ? 'Show less' : 'See more'}
                </button>
              </div>
            )}
          </section>

          {/* Keahlian */}
          <section id="keahlian">
            <SecHead eyebrow="Skills" title="What I can do" sub="Skills I've developed through real work and hands on experience." />
            <div className="skill-groups">
              {D.skillGroups.map((g) => (
                <div className="skill-group rv" key={g.name}>
                  <h3>{g.name}<em>{g.note}</em></h3>
                  <div className="skill-pills">
                    {g.bars.map(([label]) => (
                      <span className="skill-pill" key={label}>{label}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <h3 className="rv" style={{ margin: '28px 0 16px' }}>Tools & Tech</h3>
            <div className="tools-marquee-wrap rv">
              {D.toolCategories.map((c, i) => (
                <ToolMarqueeRow key={c.name} category={c} reverse={i % 2 === 1} />
              ))}
            </div>
          </section>

          <Records id="sertifikasi" eyebrow="Certifications" title="Training & Certifications"
                   sub="Scroll sideways. Click a card to read its coverage."
                   list={D.certificates} kind="cert" row={certRow} onOpen={setModal} />

          <Records id="penghargaan" eyebrow="Achievements" title="Achievements I've earned"
                   sub="Scroll sideways. Click a card to read the context."
                   list={D.achievements} kind="ach" row={achRow} onOpen={setModal} />

          {/* Aktivitas */}
          <section id="aktivitas">
            <SecHead eyebrow="Activities" title="Activities during college" sub="Grouped by category. Select a tab." />
            <div className="tabs" role="tablist">
              {D.activities.map((a, i) => (
                <button className="tab" role="tab" key={a.name} aria-selected={tab === i} onClick={() => setTab(i)}>
                  {a.name} ({a.items.length})
                </button>
              ))}
            </div>
            {D.activities.map((a, i) => (
              <div className="tabpanel" key={a.name} data-active={String(tab === i)}>
                <ol className="actlist">{a.items.map((t) => <li key={t}><span>{t}</span></li>)}</ol>
              </div>
            ))}
          </section>

          {/* Dokumentasi foto — marquee otomatis */}
          {D.documentation && (
            <section id="dokumentasi">
              <SecHead eyebrow="Documentation" title="Memories in Photos"
                       sub="Moments from high school and college" />
              <div className="marquee-wrap rv">
                <MarqueeRow label="High School - Samarinda" items={D.documentation.sma} />
                <MarqueeRow label="College - Yogyakarta" items={D.documentation.kuliah} slow />
              </div>
            </section>
          )}

          {/* Karya Kreatif */}
          <section id="kreatif">
            <SecHead eyebrow="Creative Work" title="Graphic Design & Video Editing"
                    sub="A selection of visual and audiovisual work I've created." />

            <div className="tabs" role="tablist" style={{ marginBottom: 24 }}>
              <button className="tab" role="tab" aria-selected={creativeTab === 0} onClick={() => setCreativeTab(0)}>
                Graphic Design ({D.graphicWorks.length})
              </button>
              <button className="tab" role="tab" aria-selected={creativeTab === 1} onClick={() => setCreativeTab(1)}>
                Video & Animation ({D.videoWorks.length})
              </button>
            </div>

            <div className="tabpanel" data-active={String(creativeTab === 0)}>
              <div className="design-grid">
                {(designExpanded ? D.graphicWorks : D.graphicWorks.slice(0, PREVIEW_COUNT)).map((item, i) => (
                  <DesignCard key={item.title} item={item} onOpen={() => setModal({ kind: 'design', index: i })} />
                ))}
              </div>
              {D.graphicWorks.length > PREVIEW_COUNT && (
                <div className="show-more-wrap">
                  <button className="btn" onClick={() => setDesignExpanded((v) => !v)}>
                    {designExpanded ? 'Show less' : 'See more'}
                  </button>
                </div>
              )}
            </div>

            <div className="tabpanel" data-active={String(creativeTab === 1)}>
              <div className="video-grid">
                {(videoExpanded ? D.videoWorks : D.videoWorks.slice(0, PREVIEW_COUNT)).map((item) => (
                  <VideoCard key={item.title} item={item} />
                ))}
              </div>
              {D.videoWorks.length > PREVIEW_COUNT && (
                <div className="show-more-wrap">
                  <button className="btn" onClick={() => setVideoExpanded((v) => !v)}>
                    {videoExpanded ? 'Show less' : 'See more'}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Kontak */}
          <section id="kontak">
            <SecHead eyebrow="Contact" title="Let's connect" />
            <div className="contact">
              <div className="panel tint rv">
                <h2>Open to opportunities, ready from day one.</h2>
                <p style={{ color: 'var(--ink-soft)' }}>
                  I turn business problems into systems people actually use. If you're hiring for a role in analysis, QA, project management, or IT staff, I'd love to hear what you're building.
                </p>
                <div className="hero-actions">
                  <CvSelector
                    options={D.cvOptions}
                    updated={D.cvUpdated}
                    variant="btn-solid"
                    onPick={(o) => say('Downloading CV: ' + o.label)}
                  />
                  <DownloadBtn which="portfolio" variant="btn-yellow"
                              onDownload={(f) => say('Downloading ' + f.name)}>
                    Download Portfolio
                  </DownloadBtn>
                </div>
              </div>
              <div className="rv">
                <div className="links">
                  {[
                    ['mail', 'Email', p.email, 'mailto:' + p.email],
                    ['linkedin', 'LinkedIn', p.linkedinLabel, p.linkedin],
                    ['instagram', 'Instagram', p.instagramLabel, p.instagram],
                    ['github', 'GitHub', p.githubLabel, p.github],
                    ['phone'], // penanda posisi WhatsApp
                    ['pin', 'Location', p.address, ''],
                  ].map(([icon, label, value, href]) => {
                    if (icon === 'phone') {
                      return <PhoneRow key="phone" encoded={p.phoneEncoded} />;
                    }
                    const I = Ic[icon];
                    const body = (
                      <>
                        <span className="ic-wrap"><I className="ic" /></span>
                        <span><b>{label}</b><span>{value}</span></span>
                        {href && <span className="arw"><Ic.arrow style={{ width: 16, height: 16 }} /></span>}
                      </>
                    );
                    return href
                      ? <a className="link-row" key={label} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
                      : <div className="link-row" key={label}>{body}</div>;
                  })}
                </div>
              </div>
            </div>
          </section>

          <footer>
            <div className="built-with">
              <span className="built-with-label">BUILT WITH</span>
              <div className="built-with-badges">
                <span className="bw-badge"><Ic.next />Next.js</span>
                <span className="bw-badge"><Ic.react />React</span>
                <span className="bw-badge"><Ic.css />CSS</span>
                <span className="bw-badge"><Ic.vercel />Vercel</span>
              </div>
            </div>
            <div className="fwrap">
              <span>Designed & Developed by {p.name}</span>
              <span>© 2026</span>
            </div>
          </footer>
        </main>
      </div>

      {/* Modal */}
      <div className="modal" role="dialog" aria-modal="true" data-open={String(!!modal)}>
        <div className="modal-veil" onClick={() => setModal(null)} />
        <div className="modal-card">
          <button className="modal-close" aria-label="Close" onClick={() => setModal(null)}><Ic.close /></button>
          {m && (
            <>
              {m.img ? <img className="m-img" src={m.img} alt={m.alt} /> : <div className="m-img ph">Photo slot — {m.alt}</div>}
              <div className="m-body">
                <span className="m-date">{m.date}</span>
                <h3>{m.title}</h3>
                <div className="m-sub">{m.sub}</div>
                <p>{m.body}</p>
                {m.points && <Ticks items={m.points} />}
                {m.chain && <div className="chain">{m.chain.map((c) => <span key={c}>{c}</span>)}</div>}
                {m.tags && <Tags items={m.tags} />}
                {(m.link || m.progressLink) && (
                  <div className="m-actions">
                    {m.link && (
                      <a className="btn btn-solid" href={m.link} target="_blank" rel="noopener noreferrer">
                        <Ic.ext />Visit Project
                      </a>
                    )}
                    {m.progressLink && (
                      <a className="btn" href={m.progressLink} target="_blank" rel="noopener noreferrer">
                        <Ic.link />View Documentation
                      </a>
                    )}
                  </div>
                )}
                {!m.link && !m.progressLink && m.linkLabel && (
                  <p style={{ marginTop: 18, fontSize: 13.5, color: 'var(--ink-faint)', fontWeight: 600 }}>{m.linkLabel}</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <nav ref={tabbarRef} className={'tabbar' + (menu ? ' menu-open' : '')} aria-label="Quick navigation" style={{ '--i': glowIdx }}>
        <span className="tabbar-glow" aria-hidden="true" />
        {QUICK_TABS.map((t, i) => {
          const I = Ic[t.icon];
          return (
            <a
              key={t.id}
              href={'#' + t.id}
              draggable="false"
              className={'tab-item' + (glowIdx === i ? ' active' : '')}
              aria-current={glowIdx === i ? 'true' : undefined}
              onClick={goTo(t.id)}
            >
              <I /><span>{t.label}</span>
            </a>
          );
        })}
        <button
          type="button"
          className={'tab-item' + (glowIdx === QUICK_TABS.length ? ' active' : '')}
          aria-expanded={menu}
          aria-controls="more-menu"
          onClick={() => setMenu((v) => !v)}
        >
          <Ic.grid /><span>More</span>
        </button>
      </nav>

      <div className="more-scrim" data-open={String(menu)} onClick={() => setMenu(false)} aria-hidden="true" />
      <div id="more-menu" className="more-menu" data-open={String(menu)} role="group" aria-label="More sections">
        {MORE_GROUPS.map((group, gi) => (
          <div className="more-group" key={gi}>
            {group.map((id) => {
              const n = NAV_MAP[id];
              if (!n) return null;
              const I = Ic[n.icon] || Ic.spark;
              return (
                <a
                  key={id}
                  href={'#' + id}
                  className={'more-item' + (activeId === id ? ' active' : '')}
                  aria-current={activeId === id ? 'true' : undefined}
                  onClick={goTo(id)}
                >
                  <I /><span>{n.label}</span>
                </a>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}
