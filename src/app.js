const A = '/assets/';

const missions = [
  {
    id: 'voice', number: '01', name: 'The voice agent', type: 'REAL-TIME SYSTEMS', tone: 'amber',
    short: 'A hotel call is a live transaction, not a chat completion.',
    challenge: 'A caller can change dates, switch languages, lose connectivity, or repeat a request while a booking tool is still running. The agent must know what was requested, what the backend actually did, and what it has told the caller.',
    build: 'Worked on a WebRTC voice agent with speech recognition, LLM tool calls, and hotel booking operations. Designed a compact memory model around caller intent, backend tool state, and spoken confirmation; tested stay changes, language switches, tool races, and reconnect behavior.',
    detail: 'The hard boundary is a successful booking call followed by a changed stay: confirmation must be invalidated while the booking reference remains available for an amendment. I treated idempotency and recovery as system concerns, not prompt tricks.',
    stack: ['WebRTC', 'Pipecat', 'STT', 'LLM tool calls', 'Python'],
    diagram: ['Caller', 'Speech + session', 'Agent + tools', 'PMS'],
    status: 'Built and tested · booking lifecycle work ongoing'
  },
  {
    id: 'ahos', number: '02', name: 'AHOS', type: 'AGENTIC OPERATIONS', tone: 'cyan',
    short: 'From silent hotel state to useful, controlled suggestions.',
    challenge: 'The property management system did not emit the change events an assistant would need. Suggestions based on stale or duplicate state would be worse than no suggestions at all.',
    build: 'Designed polling watchers for arrivals, departures, rooms, housekeeping, and other hotel state. A mother router interprets changes and dispatches specialized suggestion bots; batching, deduplication, idempotency, and freshness checks keep the output grounded.',
    detail: 'The design separates observation from action. The assistant can surface operational recommendations while the PMS remains the source of truth and sensitive guest data stays constrained.',
    stack: ['Agent orchestration', 'Watchers', 'PMS integration', 'Python'],
    diagram: ['PMS state', 'Watchers', 'Router', 'Suggestion bots'],
    status: 'Architecture and implementation'
  },
  {
    id: 'pricing', number: '03', name: 'Dynamic pricing', type: 'APPLIED ML', tone: 'lime',
    short: 'Demand signals turned into guarded room prices.',
    challenge: 'Hotel demand changes with booking pace, occupancy, lead time, local context, and events. A useful price needs an inference path and operational limits, not merely a trained model.',
    build: 'Reworked the pricing architecture, prepared hotel booking data, trained and validated models, and deployed scheduled inference. Combined booking velocity and occupancy signals with trend and event context, then applied guardrails before prices reached operations.',
    detail: 'Current research explores a deeper temporal and contextual model using mapped weather, holidays, and local events. That research is separate from the deployed hybrid system.',
    stack: ['Machine learning', 'Feature engineering', 'Scheduled inference', 'MLOps'],
    diagram: ['Hotel data', 'Features', 'Models', 'Guardrails'],
    status: 'Deployed hybrid system · new model in research'
  },
  {
    id: 'platform', number: '04', name: 'The machinery', type: 'PRODUCTION ENGINEERING', tone: 'rose',
    short: 'The systems around the model are part of the model’s job.',
    challenge: 'AI work has to survive shipping, monitoring, service boundaries, and changing product requirements.',
    build: 'Maintained ML production pipelines and built CI/CD workflows with Jenkins and Docker. Worked on an accounting intelligence service and supporting services for the product team, carrying work from experiments into deployed systems.',
    detail: 'I care about the seam between an impressive demo and a service somebody else can operate. Delivery, observability, and failure behavior belong in the design from the beginning.',
    stack: ['Jenkins', 'Docker', 'Python', 'Services', 'MLOps'],
    diagram: ['Experiment', 'Pipeline', 'Deployment', 'Operations'],
    status: 'Production work'
  }
];

const jobs = [
  { year: '2026 — NOW', title: 'AI/ML Engineer', company: 'Blue Enigma', text: 'Voice agents, hotel operations intelligence, dynamic pricing, and production ML.', art: 'experience-blue-enigma.png' },
  { year: '2025', title: 'Data Science Intern', company: 'Solytics Partners', text: 'Entity matching, model driven identity workflows, and service delivery.', art: 'experience-solytics.png' },
  { year: '2024', title: 'Game Designer', company: 'HeilmWater Studios', text: 'Mechanics, levels, prototypes, and collaboration across disciplines.', art: 'experience-heilmwater.png' }
];

document.querySelector('#root').innerHTML = `
  <div class="grain" aria-hidden="true"></div>
  <header class="site-header">
    <a class="brand" href="#home" aria-label="Aditya Harshit, home"><span class="brand-mark">A<span>H</span></span><span class="brand-caption">ENGINEER / WORLD BUILDER</span></a>
    <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#journey">Journey</a><a href="#sidequests">Side quests</a><a href="#contact">Contact</a></nav>
    <a class="header-cta" href="mailto:adityaharshit26@outlook.com">OPEN A CHANNEL <span aria-hidden="true">↗</span></a>
    <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">MENU</button>
  </header>
  <main>
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero-art" aria-hidden="true"></div><div class="hero-shade" aria-hidden="true"></div>
      <div class="hero-topline"><span>FIELD GUIDE / ADITYA HARSHIT</span><span>AI & ML ENGINEER · NOIDA, INDIA</span></div>
      <div class="hero-copy">
        <p class="eyebrow"><span class="diamond">◆</span> ENTER THE WORLD</p>
        <h1 id="hero-title">I BUILD<br><em>SYSTEMS</em><br>THAT SURVIVE<br>THE REAL WORLD<span class="period">.</span></h1>
        <p class="hero-intro">Voice agents, decision systems, and production ML. A game designer’s instinct for worlds; an engineer’s respect for what happens when they break.</p>
        <div class="hero-actions"><a class="action primary" href="#work">EXPLORE THE WORK <span aria-hidden="true">↘</span></a><a class="action subtle" href="#journey">MEET THE BUILDER</a></div>
      </div>
      <img class="hero-character" src="${A}hero-character.png" alt="" aria-hidden="true" />
      <div class="hero-bottom"><span>CHAPTER 00 / THE ARRIVAL</span><span>SCROLL TO CONTINUE ↓</span></div>
    </section>

    <section class="work-section section" id="work" aria-labelledby="work-title">
      <div class="section-head"><div><p class="eyebrow">01 / THE MAIN QUEST</p><h2 id="work-title">WORK IN <span>THE WILD.</span></h2></div><p>Selected systems from my time at Blue Enigma. Choose a case file to see the problem, the build, and the decisions underneath.</p></div>
      <div class="work-layout">
        <div class="mission-list" role="tablist" aria-label="Blue Enigma case files">${missions.map((m,i)=>`<button class="mission-tab ${i===0?'active':''}" role="tab" id="tab-${m.id}" aria-selected="${i===0}" aria-controls="mission-display" data-mission="${m.id}"><span class="mission-no">${m.number} / ${m.type}</span><strong>${m.name}</strong><span class="mission-arrow" aria-hidden="true">↗</span></button>`).join('')}</div>
        <div class="mission-display" id="mission-display" aria-live="polite"></div>
      </div>
      <div class="work-footnote"><span>BLUE ENIGMA / 2026—PRESENT</span><span>ARCHITECTURE, IMPLEMENTATION & RESEARCH</span></div>
    </section>

    <section class="interlude" aria-label="Engineering approach"><img src="${A}about-bg.png" alt="" loading="lazy"><div class="interlude-shade"></div><div class="interlude-content"><p class="eyebrow">THE RULE I BUILD BY</p><blockquote>“A better prompt won’t fix your voice agent’s tool calls.”</blockquote><p>The interesting part begins when the model meets state, tools, people, and failure.</p></div><span class="interlude-index">FIELD NOTE / 001</span></section>

    <section class="journey section" id="journey" aria-labelledby="journey-title"><div class="section-head"><div><p class="eyebrow">02 / CHARACTER HISTORY</p><h2 id="journey-title">THREE WORLDS.<br><span>ONE BUILDER.</span></h2></div><p>I started with games. Data science took me into models. Production AI taught me to make those models answer to reality.</p></div><div class="journey-grid">${jobs.map(j=>`<article class="job"><div class="job-art"><img src="${A+j.art}" alt="" loading="lazy"></div><div class="job-info"><span>${j.year}</span><h3>${j.company}</h3><strong>${j.title}</strong><p>${j.text}</p></div></article>`).join('')}</div><div class="journey-note"><img src="${A}about-zoltan.png" alt="" loading="lazy"><p>THE PLAYER BEHIND IT ALL</p><h3>Hello, I’m Aditya.<br><span>You can call me LazyBeaver.</span></h3><div>B.Tech in Computer Science, specializing in Data Science & AI, from IIIT Ranchi. I like systems with a little soul in them, whether they serve a hotel or a game world.</div></div></section>

    <section class="sidequests section" id="sidequests" aria-labelledby="side-title"><div class="side-bg"></div><div class="section-head"><div><p class="eyebrow">03 / OFF THE MAIN PATH</p><h2 id="side-title">SIDE <span>QUESTS.</span></h2></div><p>Some systems begin as a problem at work. Others begin because I can’t stop thinking about them.</p></div><div class="side-grid">
      <article class="side-card"><span>01 / PRODUCT EXPERIMENT</span><h3>TermNote</h3><p>A Vim minded note space with a full terminal feel, deliberate saving, and a calmer way to write.</p><div class="side-tag">INTERFACE / EDITOR</div></article>
      <article class="side-card"><span>02 / GAME PROTOTYPE</span><h3>Escape: Shift</h3><p>A body and its shadow navigate split worlds. The environment rewinds; the shadow’s changes remain.</p><div class="side-tag">PUZZLE / WORLD DESIGN</div></article>
      <article class="side-card"><span>03 / RESEARCH DIRECTION</span><h3>Temporal pricing</h3><p>Exploring how bookings, weather, holidays, and local events might shape a deeper hotel demand model.</p><div class="side-tag">DEEP LEARNING / RESEARCH</div></article>
    </div><img class="armor" src="${A}projects-armor.png" alt="" loading="lazy"></section>

    <footer id="contact" class="contact section"><div class="contact-art"></div><p class="eyebrow">04 / OPEN A CHANNEL</p><h2>GOT A HARD<br><span>PROBLEM?</span></h2><p>Tell me what you’re building. I’m always up for a thoughtful engineering conversation or a strange creative idea.</p><a class="contact-email" href="mailto:adityaharshit26@outlook.com">adityaharshit26@outlook.com <span aria-hidden="true">↗</span></a><div class="socials"><a href="https://www.linkedin.com/in/aditya-harshit-a62023248/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href="https://github.com/LazyBeaver007" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href="#home">BACK TO START ↑</a></div><div class="footerline"><span>© ${new Date().getFullYear()} ADITYA HARSHIT</span><span>BUILT FOR THE CURIOUS</span></div></footer>
  </main>`;

const display = document.querySelector('#mission-display');
const tabs = [...document.querySelectorAll('.mission-tab')];
function renderMission(id, focus = false) {
  const m = missions.find(x=>x.id===id);
  if (!m) return;
  tabs.forEach(t=>{const active=t.dataset.mission===id;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
  display.innerHTML = `<article class="mission-panel ${m.tone}" id="panel-${m.id}" role="tabpanel" aria-labelledby="tab-${m.id}" tabindex="0"><div class="panel-top"><span>CASE FILE / ${m.number}</span><span>${m.status}</span></div><div class="panel-main"><p class="panel-type">${m.type}</p><h3>${m.name}</h3><p class="panel-lede">${m.short}</p><div class="system-flow" aria-label="System flow">${m.diagram.map((step,i)=>`<span>${step}</span>${i<m.diagram.length-1?'<i aria-hidden="true">→</i>':''}`).join('')}</div><div class="panel-columns"><div><h4>THE PROBLEM</h4><p>${m.challenge}</p></div><div><h4>WHAT I BUILT</h4><p>${m.build}</p></div></div><div class="panel-insight"><span>ENGINEERING NOTE</span><p>${m.detail}</p></div><div class="panel-stack">${m.stack.map(s=>`<span>${s}</span>`).join('')}</div></div></article>`;
  if(focus) display.querySelector('.mission-panel').focus({preventScroll:true});
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>renderMission(tab.dataset.mission));
  tab.addEventListener('keydown',e=>{let next=index;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();tabs[next].focus();renderMission(tabs[next].dataset.mission);});
});
renderMission('voice');

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click',()=>{const open=document.querySelector('.site-header').classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE':'MENU';});
document.querySelectorAll('.site-header nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.site-header').classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU';}));

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('seen');observer.unobserve(entry.target);}}),{threshold:.12});
  document.querySelectorAll('.section-head,.job,.side-card,.journey-note,.interlude-content').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}
