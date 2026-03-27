import Head from 'next/head';
import fs from 'fs';
import path from 'path';

export async function getStaticProps() {
  const htmlPath = path.join(process.cwd(), 'index (1).html');
  const raw = fs.readFileSync(htmlPath, 'utf8');

  const bodyMatch = raw.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : raw;

  return {
    props: {
      body,
    },
  };
}

import { useEffect } from 'react';

export default function Home({ body }) {
  useEffect(() => {
    window.goto = (id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    window.toggleMenu = () => {
      const mm = document.getElementById('mm');
      mm?.classList.toggle('open');
    };

    window.stab = (btn, id) => {
      document.querySelectorAll('.tb').forEach((b) => b.classList.remove('act'));
      document.querySelectorAll('.tc').forEach((t) => t.classList.remove('act'));
      btn.classList.add('act');
      document.getElementById(id).classList.add('act');
    };

    window.fp = (btn, cat) => {
      document.querySelectorAll('.fb').forEach((b) => b.classList.remove('act'));
      btn.classList.add('act');
      document.querySelectorAll('.proj').forEach((c) => {
        c.style.display = cat === 'all' || c.dataset.c === cat ? '' : 'none';
      });
    };

    let ti = 0;
    const tt = document.getElementById('tt');
    const tc = tt?.querySelectorAll('.tcard2');
    const updT = () => {
      if (!tt || !tc?.length) return;
      const w = tc[0].offsetWidth + 28;
      tt.style.transform = `translateX(-${ti * w}px)`;
    };
    const tNext = () => {
      ti = ti >= Math.ceil(tc.length / 2) - 1 ? 0 : ti + 1;
      updT();
    };
    const tPrev = () => {
      ti = ti <= 0 ? Math.ceil(tc.length / 2) - 1 : ti - 1;
      updT();
    };

    const interval = setInterval(tNext, 5500);

    window.addEventListener('scroll', () => {
      const button = document.getElementById('btt');
      button?.classList.toggle('show', window.scrollY > 400);
    });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add('in'), i * 55);
      });
    }, { threshold: .1 });

    document.querySelectorAll('.rv').forEach((el) => obs.observe(el));

    const counter = (el, target, pre = '', suf = '') => {
      let n = 0;
      const step = target / 80;
      const t = setInterval(() => {
        n = Math.min(n + step, target);
        el.textContent = pre + Math.floor(n) + suf;
        if (n >= target) clearInterval(t);
      }, 20);
      return t;
    };

    const sObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        counter(document.getElementById('s1'), 2, '$', 'B+');
        counter(document.getElementById('s2'), 18);
        counter(document.getElementById('s3'), 200, '', '+');
        counter(document.getElementById('s4'), 15);
        sObs.disconnect();
      }
    }, { threshold: .5 });

    const statsEl = document.getElementById('stats');
    if (statsEl) sObs.observe(statsEl);

    return () => {
      clearInterval(interval);
      obs.disconnect();
      sObs.disconnect();
    };
  }, []);

  return (
    <>
      <Head>
        <title>Diamond Capital Africa | Investment Facilitation Across Africa</title>
        <meta
          name="description"
          content="Diamond Capital Africa — premier investment facilitation across real estate, energy, procurement and government tenders in Africa."
        />
        <link rel="icon" href="/assets/Logo.png" type="image/png" />
        <meta property="og:title" content="Diamond Capital Africa | Investment Facilitation Across Africa" />
        <meta
          property="og:description"
          content="Bridging global investors and high-impact African opportunities in real estate, energy, procurement, and government tenders."
        />
        <meta property="og:image" content="/assets/Logo.png" />
        <meta property="og:type" content="website" />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
