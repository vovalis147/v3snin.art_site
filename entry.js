(() => {
  const key = "vesnin-entered-v1";
  const force = new URLSearchParams(location.search).get("intro") === "1";
  if (!force && location.hash) return;
  try { if (!force && sessionStorage.getItem(key)) return; } catch {}
  if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) return;
  const ru = document.documentElement.lang.toLowerCase().startsWith("ru");
  const gate = document.createElement("dialog");
  gate.className = "entry-screen";
  gate.lang = ru ? "ru" : "en";
  gate.setAttribute("aria-labelledby", "entry-title");
  gate.innerHTML = `<div class="entry-film">
    <svg class="entry-branches" aria-hidden="true"></svg>
    <div class="entry-content">
      <p class="entry-kicker">${ru ? "ЦИФРОВАЯ ГРАФИКА · ОБЛОЖКИ · ПАНОРАМЫ" : "DIGITAL ART · COVERS · PANORAMAS"}</p>
      <h2 id="entry-title">V3snin.art</h2>
      <div class="entry-trigger">
        <svg class="entry-chip" viewBox="0 0 238 94" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="entry-polish" x1="0%" y1="0%" x2="76%" y2="100%">
            <stop stop-color="#f0fffd"/><stop offset=".36" stop-color="#90d1c8" stop-opacity=".72"/>
            <stop offset=".69" stop-color="#89beb8" stop-opacity=".36"/><stop offset="1" stop-color="#d4fff7"/>
          </linearGradient></defs>
          <rect class="chip-silhouette" x="40" y="23" width="158" height="48" rx="5"/>
          <rect class="chip-lid" x="44" y="26" width="150" height="42" rx="3"/>
          <path class="chip-specular" d="M46 36 V30 Q46 28 49 28 H80 M88 28 H98 M150 66 H190 Q192 66 192 63 V58"/>
          <path class="chip-index" d="M52 33 H55 M53.5 31.5 V34.5 M184 60 H188 M184 63 H188"/>
          <path class="chip-pins" d="M40 34 H31 L23 26 H14 M40 43 H22 L17 38 H10 M40 51 H22 L17 56 H10 M40 60 H31 L23 68 H14 M198 34 H207 L215 26 H224 M198 43 H216 L221 38 H228 M198 51 H216 L221 56 H228 M198 60 H207 L215 68 H224 M78 23 V16 L72 10 H63 M98 23 V9 H93 M140 23 V9 H145 M160 23 V16 L166 10 H175 M78 71 V78 L72 84 H63 M98 71 V85 H93 M140 71 V85 H145 M160 71 V78 L166 84 H175"/>
          <path class="chip-leaves" d="M23 26 Q13 26 11 17 Q20 17 23 26 Z M23 68 Q20 77 11 77 Q12 70 23 68 Z M215 26 Q218 17 227 17 Q225 26 215 26 Z M215 68 Q225 69 227 77 Q218 77 215 68 Z"/>
          <path class="chip-veins" d="M23 26 14 19 M23 68 14 75 M215 26 224 19 M215 68 224 75"/>
          <path class="chip-contacts" d="M10 38h.1 M10 56h.1 M228 38h.1 M228 56h.1 M63 10h.1 M93 9h.1 M145 9h.1 M175 10h.1 M63 84h.1 M93 85h.1 M145 85h.1 M175 84h.1"/>
        </svg>
        <button type="button" class="entry-start" autofocus>${ru ? "Войти" : "Enter"} <span aria-hidden="true">↗</span></button>
      </div>
    </div>
  </div>`;
  document.body.append(gate);
  const button = gate.querySelector(".entry-start");
  const film = gate.querySelector(".entry-film");
  const field = gate.querySelector(".entry-branches");
  const canvasNS = "http://www.w3.org/2000/svg";
  const wordmark=gate.querySelector("#entry-title");
  function sizeButton(){
    const width=wordmark.getBoundingClientRect().width;
    if(width>0) gate.style.setProperty("--entry-match-width",Math.round(width)+"px");
  }
  const sizing=typeof ResizeObserver==="function"?new ResizeObserver(sizeButton):null;
  let timer = 0;
  function finish() {
    if (!gate.isConnected) return;
    clearTimeout(timer);
    sizing?.disconnect();
    try { sessionStorage.setItem(key, "1"); } catch {}
    gate.close();
    gate.remove();
    document.documentElement.classList.remove("entry-locked");
    const title = document.querySelector("#hero-title");
    if (title) { title.setAttribute("tabindex", "-1"); title.focus({preventScroll:true}); }
  }
  gate.addEventListener("cancel", event => {event.preventDefault(); finish();});
  function branch(points, secondary, delay) {
    const p = document.createElementNS(canvasNS, "path");
    p.setAttribute("pathLength","1");
    p.setAttribute("d", points.map((v,i) => (i ? "L" : "M") + v.map(n => n.toFixed(1)).join(" ")).join(" "));
    p.setAttribute("class",secondary ? "entry-fork" : "entry-bolt");
    p.style.setProperty("--branch-delay",delay+"ms");
    const track = p.cloneNode(false);
    track.setAttribute("class", secondary ? "entry-glass-track track-fork" : "entry-glass-track");
    field.insertBefore(track, field.firstChild);
    field.append(p);
  }
  function leaf(base, tip, width, delay) {
    const v=[tip[0]-base[0],tip[1]-base[1]],len=Math.hypot(...v);
    const mx=(base[0]+tip[0])/2,my=(base[1]+tip[1])/2,nx=-v[1]/len*width,ny=v[0]/len*width;
    const p=document.createElementNS(canvasNS,"path");
    p.setAttribute("d",`M${base.join(" ")} Q${mx+nx} ${my+ny} ${tip.join(" ")} Q${mx-nx} ${my-ny} ${base.join(" ")}`);
    p.setAttribute("pathLength","1");p.setAttribute("class","entry-leaf");
    p.style.setProperty("--branch-delay",delay+"ms");field.append(p);
  }
  function pad(point,delay){
    const p=document.createElementNS(canvasNS,"circle");
    p.setAttribute("cx",point[0]);p.setAttribute("cy",point[1]);p.setAttribute("r","2.1");
    p.setAttribute("class","entry-pad");p.style.setProperty("--branch-delay",delay+"ms");field.append(p);
  }
  function draw() {
    const box=gate.getBoundingClientRect(), b=button.getBoundingClientRect();
    const x=b.left+b.width/2-box.left, y=b.top+b.height/2-box.top;
    field.setAttribute("viewBox","0 0 "+box.width+" "+box.height);
    const xRange=Math.min(box.width*.265,455);
    const yUp=Math.min(box.height*.27,245);
    const yDown=Math.max(22,Math.min(box.height*.22,box.height*.86-y,200));
    const arms=[[0,-yUp],[xRange,0],[0,yDown],[-xRange,0]];
    const pitch=Math.max(6,Math.min(12,box.width*.024));
    const left=Math.max(box.width*.12,x-xRange),right=Math.min(box.width*.88,x+xRange);
    const top=Math.max(box.height*.12,y-yUp),bottom=Math.min(box.height*.89,y+yDown);
    const frame=(a,b)=>[Math.max(left,Math.min(right,a)),Math.max(top,Math.min(bottom,b))];
    arms.forEach(([dx,dy],i)=>{
      const length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;
      const origin=Math.min(.42,(dx===0?b.height:b.width)/length*.40);
      function at(t,k){return frame(x+dx*t+nx*k,y+dy*t+ny*k);}
      for(let lane=0;lane<3;lane++){
        const k=(lane-1)*pitch;
        const hand=lane===0?-1:lane===2?1:(i%2?-1:1);
        const flare=hand*Math.min(length*.26,54);
        const stop=[.85,1,.93][(lane+i)%3];
        const launch=at(origin,k),elbow=at(.44,k);
        const spline=[launch,at(.33,k),elbow,at(.53,k+flare*.33),at(.66,k+flare*.33),at(.76,k+flare*.64),at(stop,k+flare*.64)];
        branch(spline,false,(i*3+lane)*2);
        pad(spline.at(-1),145+i*11+lane*9);
        for(let fork=0;fork<2;fork++){
          const off=k+flare*(.52+fork*.36)+(fork?hand*pitch*.73:0);
          const joint=spline[2+fork];
          const bud=at(.57+fork*.13,off);
          const tip=at(.77+fork*.15,off+flare*.21);
          branch([joint,bud,at(.64+fork*.13,off),tip],true,48+i*13+lane*9+fork*43);
          leaf(bud,at(.65+fork*.15,off+hand*pitch*(1.55+lane*.30)),Math.min(9,pitch*.9),75+(i*6+lane*2+fork)*5);
          if((i+lane+fork)%2===0) pad(tip,174+i*12+lane*8+fork*9);
        }
      }
    });
  }
  button.addEventListener("click", () => {
    if (gate.classList.contains("entry-strike")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {finish();return;}
    draw();
    button.setAttribute("aria-disabled","true");
    gate.classList.add("entry-strike");
    film.addEventListener("animationend",e=>{if(e.target===film&&e.animationName==="entry-clear")finish();});
    timer=setTimeout(finish,770);
  });
  try {
    gate.showModal();
    sizeButton();
    sizing?.observe(wordmark);
    document.documentElement.classList.add("entry-locked");
  } catch {gate.remove();}
})();
