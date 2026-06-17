import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';

const verticals = [
  { emoji: '💘', name: 'Dating', desc: 'Mainstream & adult dating campaigns. SOI, DOI and trial offers across tier-1 GEOs with proven funnels.', pill: 'High Volume' },
  { emoji: '💊', name: 'Nutra', desc: 'Weight loss, supplements, skincare. Native & push traffic specialization with compliant creatives.', pill: 'Premium GEOs' },
  { emoji: '🎰', name: 'Gambling', desc: 'Online casino, sports betting, poker. FTD-focused funnels with high player LTV and retention.', pill: 'Top ROI' },
  { emoji: '🔞', name: 'Adult', desc: 'Adult content & services. Compliant campaigns via premium adult traffic networks at scale.', pill: 'Specialized' },
  { emoji: '🎁', name: 'Sweepstakes', desc: 'CC-submit & SOI sweeps. Push, pop and display traffic with high conversion rates globally.', pill: 'Mass Scale' },
  { emoji: '₿', name: 'Crypto Offers', desc: 'Crypto trading platforms, wallets and exchange offers. FTD & CPA models in regulated GEOs.', pill: 'Emerging' },
  { emoji: '📱', name: 'Mainstream', desc: 'App installs, e-commerce, utilities. Google, Meta and TikTok performance campaigns at scale.', pill: 'Versatile' },
  { emoji: '🎮', name: 'iGaming', desc: 'Fantasy sports, esports betting and skill-based gaming platforms. Fast-growing vertical expertise.', pill: 'Fast Growth' },
];

const sources = [
  { ico: '🚀', name: 'PropellerAds', sub: 'Push / Pop / OnClick' },
  { ico: '🔍', name: 'Google Ads', sub: 'Search / Display / YouTube' },
  { ico: '🍎', name: 'Apple Search Ads', sub: 'iOS App Install' },
  { ico: '📘', name: 'Meta Ads', sub: 'Facebook / Instagram' },
  { ico: '🎵', name: 'TikTok Ads', sub: 'In-Feed / TopView / Spark' },
  { ico: '📰', name: 'Native Ads', sub: 'Taboola / Outbrain' },
  { ico: '🔔', name: 'Push Notifications', sub: 'Web & In-App Push' },
  { ico: '💥', name: 'Pop Traffic', sub: 'Popunder / Interstitial' },
];

const partners = [
  { ico: '🌐', name: 'Ads.com' },
  { ico: '⚡', name: 'Tonic' },
  { ico: '🔭', name: 'Visymo' },
  { ico: '💼', name: 'ClickDealer' },
  { ico: '🏅', name: 'VortexHub' },
  { ico: '🎯', name: 'AdVance Pro' },
  { ico: '💎', name: 'PeakNet CPA' },
  { ico: '🔗', name: 'LynkAffiliates' },
  { ico: '🚀', name: 'FluxMedia' },
  { ico: '🌟', name: 'NorthStar Network' },
  { ico: '📊', name: 'Affiliate Networks' },
  { ico: '🤝', name: 'CPA Networks' },
];

const checklist = [
  { title: 'Full Funnel Optimization', body: 'From creative A/B testing to post-click landing page optimization. Every touchpoint tracked and improved continuously.' },
  { title: 'Direct Publisher Relationships', body: 'We maintain direct deals with top publishers and ad networks — cutting costs and boosting campaign performance.' },
  { title: 'Real-Time Reporting Dashboards', body: 'Live dashboards with full transparency on spend, impressions, conversions and revenue attribution — 24/7.' },
  { title: 'Dedicated Account Manager', body: 'Every partner gets a dedicated team member. No ticket queues, no delays — direct Telegram/Skype communication.' },
];

const featureCards = [
  { ico: '📈', title: 'Data-Driven Buying', body: 'Bidding strategies informed by real conversion data. No guesswork — pure performance logic at scale.' },
  { ico: '🛡️', title: 'Brand-Safe Traffic', body: 'Custom placement lists and negative keyword exclusions to protect your brand at all times.' },
  { ico: '🌍', title: 'Global GEO Coverage', body: 'Tier-1, LATAM, APAC and MENA — we have the infrastructure to scale to any region instantly.' },
  { ico: '⚡', title: '48h Campaign Launch', body: 'From brief to live in under 48 hours. Streamlined onboarding means you never miss a traffic window.' },
];

export default function Home() {
  useScrollReveal();

  useEffect(() => {
    const orbA = document.querySelector('.orb-a');
    const orbB = document.querySelector('.orb-b');
    const onScroll = () => {
      const y = window.scrollY;
      if (orbA) orbA.style.transform = `translateY(${y * 0.12}px)`;
      if (orbB) orbB.style.transform = `translateY(${y * 0.08}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
      <>
        {/* HERO */}
        <section className="hero">
          <div className="hero-grid"></div>
          <div className="orb orb-a"></div>
          <div className="orb orb-b"></div>
          <div className="orb orb-c"></div>

          <div className="hero-deco" aria-hidden="true">
            <svg viewBox="0 0 600 800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
              <circle cx="400" cy="400" r="320" stroke="rgba(201,151,59,0.6)" strokeWidth="1"></circle>
              <circle cx="400" cy="400" r="220" stroke="rgba(62,114,236,0.5)" strokeWidth="0.8"></circle>
              <circle cx="400" cy="400" r="120" stroke="rgba(201,151,59,0.4)" strokeWidth="0.6"></circle>
              <line x1="80" y1="400" x2="720" y2="400" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5"></line>
              <line x1="400" y1="80" x2="400" y2="720" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5"></line>
              <circle cx="400" cy="80" r="5" fill="rgba(201,151,59,0.8)"></circle>
              <circle cx="720" cy="400" r="5" fill="rgba(62,114,236,0.8)"></circle>
              <circle cx="400" cy="720" r="5" fill="rgba(201,151,59,0.8)"></circle>
              <circle cx="80" cy="400" r="5" fill="rgba(62,114,236,0.8)"></circle>
            </svg>
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ maxWidth: 780 }}>
              <div className="hero-badge" data-a="up">
                <span className="badge-pulse"></span>
                Performance Media Buying Team
              </div>

              <h1 className="hero-h1" data-a="up" data-d="1">
                <span style={{ display: 'block' }}>Performance Media</span>
                <span style={{ display: 'block' }}>Buying Team&nbsp;|&nbsp;<span className="hl">Rhine Media</span></span>
              </h1>

              <p className="hero-sub" data-a="up" data-d="2">
                We buy traffic for <strong>Dating, Nutra, Gambling, Sweepstakes, iGaming</strong> and more —
                across all major channels, in every major GEO, at premium scale.
              </p>

              <div className="hero-actions" data-a="up" data-d="3">
                <Link to="/contact" className="btn btn-primary">
                  Start Cooperation
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M1 6.5h11M6.5 1.5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </Link>
                <Link to="/contact" className="btn btn-ghost">Get in Touch</Link>
              </div>

              <div className="hero-kpis" data-a="up" data-d="4">
                <div className="kpi"><span className="kpi-v">$12M+</span><span className="kpi-l">Monthly Ad Spend</span></div>
                <div className="kpi"><span className="kpi-v">340%</span><span className="kpi-l">Average Campaign ROI</span></div>
                <div className="kpi"><span className="kpi-v">8+</span><span className="kpi-l">Traffic Channels</span></div>
                <div className="kpi"><span className="kpi-v">60+</span><span className="kpi-l">GEOs Worldwide</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <div className="stats-band">
          <div className="container">
            <div className="stats-row">
              <div className="stat-cell" data-a="up">
                <div className="stat-num">4.2B+</div>
                <div className="stat-lbl">Ad Impressions / Month</div>
                <div className="stat-sub">Across all traffic sources</div>
              </div>
              <div className="stat-cell" data-a="up" data-d="2">
                <div className="stat-num">340%</div>
                <div className="stat-lbl">Average ROI</div>
                <div className="stat-sub">Verified by partners</div>
              </div>
              <div className="stat-cell" data-a="up" data-d="3">
                <div className="stat-num">7</div>
                <div className="stat-lbl">Verticals Mastered</div>
                <div className="stat-sub">Dating, Nutra, Gambling &amp; more</div>
              </div>
              <div className="stat-cell" data-a="up" data-d="4">
                <div className="stat-num">60+</div>
                <div className="stat-lbl">Global GEOs</div>
                <div className="stat-sub">Tier-1 &amp; emerging markets</div>
              </div>
            </div>
          </div>
        </div>

        {/* VERTICALS */}
        <section className="section verticals" id="verticals">
          <div className="container">
            <div className="sec-center" data-a="up">
              <div className="eyebrow">Our Verticals</div>
              <h2 className="sec-title">Niches We <span className="text-gold">Dominate</span></h2>
              <p className="sec-sub">Deep expertise across the highest-performing verticals in performance marketing.</p>
            </div>

            <div className="v-grid">
              {verticals.map((v, i) => (
                  <div className="v-card" data-a="up" data-d={String((i % 4) + 1)} key={v.name}>
                    <span className="v-emoji">{v.emoji}</span>
                    <h3 className="v-name">{v.name}</h3>
                    <p className="v-desc">{v.desc}</p>
                    <span className="v-pill">{v.pill}</span>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRAFFIC SOURCES */}
        <section className="section traffic" id="traffic">
          <div className="container">
            <div className="sec-center" data-a="up">
              <div className="eyebrow">Traffic Sources We Master</div>
              <h2 className="sec-title">Every Major <span className="text-blue">Channel</span></h2>
              <p className="sec-sub">Full-stack traffic expertise across paid, native, push and programmatic channels worldwide.</p>
            </div>

            <div className="src-grid">
              {sources.map((s, i) => (
                  <div className="src-card" data-a="scale" data-d={String((i % 4) + 1)} key={s.name}>
                    <div className="src-ico">{s.ico}</div>
                    <div className="src-name">{s.name}</div>
                    <div className="src-sub">{s.sub}</div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARTNERS MARQUEE */}
        <section className="partners" id="partners">
          <div className="container">
            <div className="sec-center" data-a="up">
              <div className="eyebrow">Trusted Partners &amp; Networks</div>
              <h2 className="sec-title">Working with the <span className="text-gold">Best in Class</span></h2>
              <p className="sec-sub">We maintain direct relationships with premium ad networks, affiliate networks and CPA platforms worldwide.</p>
            </div>
          </div>

          <div className="marquee-wrap" style={{ marginTop: 44 }}>
            <div className="marquee-track">
              {[...partners, ...partners].map((p, i) => (
                  <div className="p-chip" key={`${p.name}-${i}`}>
                    <div className="p-chip-ico">{p.ico}</div>
                    <span className="p-chip-name">{p.name}</span>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY US / FEATURES */}
        <section className="section features" id="why-us">
          <div className="container">
            <div className="feat-layout">
              <div className="feat-content">
                <div className="eyebrow" data-a="left">Why Choose Rhine Media</div>
                <h2 className="sec-title" data-a="left" data-d="1">
                  Precision. Scale.<br /><span className="text-gold">Performance.</span>
                </h2>
                <p className="sec-sub" data-a="left" data-d="2">
                  We&apos;re not a media network — we&apos;re your in-house buying team. Deep expertise,
                  real accountability and transparent reporting on every dollar spent.
                </p>

                <div className="check-list" style={{ marginTop: 36 }}>
                  {checklist.map((c, i) => (
                      <div className="check-item" data-a="left" data-d={String(i + 2)} key={c.title}>
                        <div className="chk">✓</div>
                        <div className="chk-body">
                          <h4>{c.title}</h4>
                          <p>{c.body}</p>
                        </div>
                      </div>
                  ))}
                </div>
              </div>

              <div className="feat-cards" data-a="right" data-d="2">
                {featureCards.map((f) => (
                    <div className="fc" key={f.title}>
                      <div className="fc-ico">{f.ico}</div>
                      <h4 className="fc-title">{f.title}</h4>
                      <p className="fc-body">{f.body}</p>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-sec">
          <div className="container">
            <div className="cta-box" data-a="scale">
              <div className="eyebrow" style={{ justifyContent: 'center' }}>Let&apos;s Scale Together</div>
              <h2>Ready to <span className="text-gold">Maximize</span> Your ROI?</h2>
              <p>Join the brands and affiliate partners who trust Rhine Media to deliver performance at scale, in every major GEO.</p>
              <div className="cta-btns">
                <Link to="/contact" className="btn btn-primary">
                  Start Cooperation
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M1 6.5h11M6.5 1.5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </Link>
                <Link to="/contact" className="btn btn-gold-outline">Get in Touch</Link>
              </div>
            </div>
          </div>
        </section>
      </>
  );
}