(() => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs = {}) => {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };
  const stops = [
    ['.wall-graphics', 'graphics', 'M 0 66 C 102 64 147 25 258 23 C 372 21 339 85 269 72 C 220 63 285 32 382 40 S 574 86 725 48 Q 842 15 1000 46'],
    ['#projects', 'merch', 'M 0 67 C 68 68 118 61 156 52 L 184 41 H 236 L 270 56 C 325 75 363 66 423 40 Q 474 20 524 39 L 552 51 H 618 L 649 38 C 720 17 764 62 829 56 Q 909 50 1000 31'],
    ['.wall-panoramas', 'panoramas', 'M 0 70 C 120 68 138 46 286 45 C 470 43 560 48 723 40 S 917 36 1000 43'],
    ['#contact', 'contact', 'M 0 75 C 130 74 220 36 368 40 S 563 57 725 43']
  ];
  // Each offshoot starts exactly on the original pulse path.
  const growth = {
    graphics: [[.18,1,1],[.45,1,-1],[.73,1,1]],
    merch: [[.18,1,-1],[.45,1,1],[.73,1,-1]],
    panoramas: [[.18,1,-1],[.46,1,1],[.78,1,-1]],
    contact: [[.22,1,1]]
  };
  const sprout = (trace, t, direction, side, i) => {
    const point = trace.getPointAtLength(trace.getTotalLength()*t);
    const group = make('g',{class:'spring-growth',transform:'translate('+point.x+' '+point.y+') scale('+direction+' '+side+')'});
    const stem = make('path',{class:'spring-branch',pathLength:1,d:'M0 0 C18 2 24 19 47 22 S73 20 90 26 M85 25 C111 20 112 8 132 8'});
    const circuit = make('path',{class:'spring-circuit',pathLength:1,d:'M90 26 L104 32 H155 L168 39 H187 M132 8 L145 13 H167'});
    const leaves = make('path',{class:'spring-leaf',d:'M47 22 C42 12 53 6 73 8 C68 17 60 22 47 22 Z M87 25 C80 34 63 40 52 35 C62 28 73 24 87 25 Z M130 8 C126 3 136 0 148 2 C146 7 138 10 130 8 Z'});
    const veins = make('path',{class:'spring-vein',d:'M48 21 Q58 15 68 11 M84 26 Q70 30 58 34 M131 8 L143 4'});
    const contacts = make('path',{class:'spring-pin',d:'M187 37 h7 v4 h-7 Z M167 11 h7 v4 h-7 Z'});
    const flare=make('path',{class:'spring-flare',pathLength:1,d:'M0 0 C18 2 24 19 47 22 S73 20 90 26 L104 32 H155 L168 39 H187'});
    const delays=[40,155,255];
    group.style.setProperty('--echo-delay',delays[i%3]+'ms');
    group.append(stem,circuit,leaves,veins,contacts,flare);
    return {group,stem,circuit,t,armed:false};
  };
  if (stops.some(([s]) => !document.querySelector(s))) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const strips = stops.map(([selector, name, d]) => {
    const wrap = document.createElement('div');
    wrap.className = 'runaway-strip';
    wrap.dataset.stop = name;
    wrap.setAttribute('aria-hidden', 'true');
    const imprint = document.createElement('span');
    imprint.className = 'runaway-imprint';
    const svg = make('svg', {class:'runaway-ribbon', viewBox:'0 0 1000 100', preserveAspectRatio:'none'});
    const ink = make('path', {class:'ink', d});
    const trace = make('path', {class:'trace', d, opacity:0});
    const runner = make('circle', {class:'runner', r:0, opacity:0});
    svg.append(ink);
    svg.append(trace);
    wrap.append(imprint, svg);
    document.querySelector(selector).before(wrap);
    const branches=growth[name].map(([t,x,y],i)=>sprout(trace,t,x,y,i));
    svg.append(...branches.map(b=>b.group),runner);
    return {wrap, imprint, trace, runner, branches, length:trace.getTotalLength()};
  });
  const phone = matchMedia('(max-width: 700px)');
  const rail = make('svg', {class:'runaway-rail', 'aria-hidden':'true', opacity:0});
  const syncRail = () => { rail.style.display = phone.matches ? 'none' : ''; };
  syncRail();
  phone.addEventListener('change', syncRail);
  const trail = make('path');
  const dot = make('circle', {r:2.6});
  rail.append(trail, dot);
  document.body.append(rail);
  const clamp = (n, lo=0, hi=1) => Math.max(lo, Math.min(hi, n));
  const smooth = v => v*v*(3-2*v);
  const brand = document.querySelector('.brand');
  let pos = scrollY, frame = 0;
  function draw() {
    frame = 0;
    if (reduced.matches) { rail.setAttribute('opacity', 0); return; }
    const target = Math.max(0, scrollY);
    pos += (target-pos)*.28;
    if (Math.abs(target-pos)<.4) pos=target;
    const h = innerHeight;
    const launch = clamp(pos / Math.min(245,h*.38));
    const brandRect = brand.getBoundingClientRect();
    const edge = innerWidth > 700 ? 10 : 7;
    const x = edge + (brandRect.right-edge-18)*(1-smooth(launch));
    const y = (Math.max(27,brandRect.height*.7+14))*(1-smooth(launch)) + h*.53*smooth(launch) + pos-target;
    let active = 0, finish = 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight-h);
    for (const {wrap, imprint, trace, runner, branches, length} of strips) {
      const b = wrap.getBoundingClientRect();
      const delta = y - (b.top + b.height*.46);
      const span = clamp(h*.25,120,230);
      const isFinal = wrap.dataset.stop === 'contact';
      // Keep the same onset and spark easing; the flatter second route clears in a shorter stroke.
      const strikeSpan = wrap.dataset.stop === 'merch' ? span*.86 : span;
      const topOnPage = b.top+target;
      // A short footer cannot pass the usual playhead at mid-screen.
      // Use the last available scroll distance, without adding blank space.
      const visibleAt = Math.max(0, topOnPage-h+Math.min(18,b.height/2));
      const from = Math.min(maxScroll-1, Math.max(visibleAt, maxScroll-span));
      const p = isFinal ? clamp((pos-from)/Math.max(1,maxScroll-from)) : clamp((delta+span*.56)/strikeSpan);
      if (isFinal) finish = p;
      const lit = smooth(clamp(p*6))*(isFinal ? 1-.64*smooth(clamp((p-.8)/.2)) : smooth(clamp((1-p)*4)));
      active = Math.max(active, lit);
      const travel = smooth(p);
      const at = length * travel;
      for (const branch of branches) {
        const {group,stem,circuit,t}=branch;
        if (travel < t-.08 && branch.armed) {
          branch.armed=false;
          group.classList.remove('afterstrike');
        }
        if (travel >= t && !branch.armed) {
          branch.armed=true;
          if (b.bottom>0 && b.top<h) group.classList.add('afterstrike');
        }
        const grow=smooth(clamp((travel-t)*8));
        group.style.setProperty("--bloom",String(.4+grow*lit*.6));
        stem.style.strokeDashoffset=String(1-grow);
        circuit.style.strokeDashoffset=String(1-smooth(clamp((travel-t-.038)*9)));
        group.style.setProperty("--charge",String(.22+.78*grow*lit));
      }
      const tail = Math.min(length*.42, at);
      trace.setAttribute('stroke-dasharray', '0 '+Math.max(0,at-tail)+' '+tail+' '+length);
      trace.setAttribute('opacity', lit);
      if (lit > 0 && b.width > 0) {
        const point = trace.getPointAtLength(at);
        runner.setAttribute('cx', point.x);
        runner.setAttribute('cy', point.y);
        runner.setAttribute('r', Math.min(4, 2300/b.width));
      }
      runner.setAttribute('opacity', isFinal && p >= .998 ? .82 : lit);
      imprint.style.opacity = String(.30 + lit*.48);
    }
    if (!phone.matches) {
      const end = smooth(clamp((finish-.5)*2));
      rail.setAttribute('opacity', smooth(clamp(pos/20)) * (1-end) * (1-.74*active));
      trail.setAttribute('d', 'M '+(x+9*(1-launch))+' '+(y-23)+' Q '+(x+2)+' '+(y-11)+' '+x+' '+y);
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
    }
    if (pos !== target) frame=requestAnimationFrame(draw);
  }
  function queue(){ if(!frame) frame=requestAnimationFrame(draw); }
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue,{passive:true});
  reduced.addEventListener('change',queue);
  queue();
})();
