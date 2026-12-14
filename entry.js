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
      <h2 id="entry-title" aria-label="V3snin.art"><span aria-hidden="true">V<b>3</b>SNIN<span class="entry-domain"><i>.</i>ART</span></span></h2>
      <div class="entry-trigger">
        <button type="button" class="entry-start" aria-label="${ru ? "Открыть портфолио" : "Open portfolio"}" autofocus>
          <svg class="entry-touch" viewBox="0 0 112 112" aria-hidden="true">
            <defs>
              <linearGradient id="touch-edge" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
                <stop stop-color="#e7fff5" stop-opacity=".92"/>
                <stop offset=".36" stop-color="#7cbfac" stop-opacity=".52"/>
                <stop offset=".70" stop-color="#5c9989" stop-opacity=".45"/>
                <stop offset="1" stop-color="#c0fff3" stop-opacity=".9"/>
              </linearGradient>
            </defs>
            <path class="touch-pins" d="M44 16V9h-4m16 7V6m12 10V9h4 M44 96v7h-4m16-7v10m12-10v7h4 M16 44H9v-4m7 16H6m10 12H9v4 M96 44h7v-4m-7 16h10M96 68h7v4"/>
            <path class="touch-shell" d="M25 16H87l9 9v62l-9 9H25l-9-9V25Z"/>
            <path class="touch-edges" d="M34 25h-6l-3 3v6m53-9h6l3 3v6M25 78v6l3 3h6m53-9v6l-3 3h-6"/>
            <path class="touch-trace" d="M56 16v8l-4 4m4 68v-8l4-4M16 56h8l4-4m68 4h-8l-4 4"/>
            <g class="touch-print">
              <path d="M34 54a22 22 0 0 1 44 0v9c0 3-.2 6-.7 9"/>
              <path d="M37 65c1.2-3.6 2-7 2-11a17 17 0 0 1 34 0v9c0 5-.7 10.2-2.2 14"/>
              <path d="M41 71c2.2-5.2 3-10.1 3-17a12 12 0 0 1 24 0v10c0 5.5-1 11-3 15"/>
              <path d="M45 76c2.8-5.8 4-12.5 4-22a7 7 0 0 1 14 0v9"/>
              <path d="M51 79c3.7-7.5 5-15.5 5-25m6.5 14c-.5 4.8-1.7 8.9-3 12"/>
            </g>
            <path class="touch-scan" d="M32 56h48"/>
          </svg>
        </button>
      </div>
    </div>
  </div>`;
  document.body.append(gate);
  const button = gate.querySelector(".entry-start");
  const film = gate.querySelector(".entry-film");
  const field = gate.querySelector(".entry-branches");
  const canvasNS = "http://www.w3.org/2000/svg";
  let timer = 0;
  function finish() {
    if (!gate.isConnected) return;
    clearTimeout(timer);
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
      const origin=Math.min(.66,(dx===0?b.height:b.width)/length*.40);
      function at(t,k){return frame(x+dx*t+nx*k,y+dy*t+ny*k);}
      for(let lane=0;lane<3;lane++){
        const k=(lane-1)*pitch;
        const hand=lane===0?-1:lane===2?1:(i%2?-1:1);
        const flare=hand*Math.min(length*.26,54);
        const stop=[.85,1,.93][(lane+i)%3];
        const launch=at(origin,k);
        const forward=t=>origin+(1-origin)*t;
        const spline=[launch,at(forward(.14),k),at(forward(.28),k),at(forward(.43),k+flare*.33),at(forward(.58),k+flare*.33),at(forward(.70),k+flare*.64),at(forward(stop),k+flare*.64)];
        branch(spline,false,(i*3+lane)*2);
        pad(spline.at(-1),145+i*11+lane*9);
        for(let fork=0;fork<2;fork++){
          const off=k+flare*(.52+fork*.36)+(fork?hand*pitch*.73:0);
          const joint=spline[2+fork];
          const bud=at(forward(.48+fork*.13),off);
          const tip=at(forward(.72+fork*.15),off+flare*.21);
          branch([joint,bud,at(forward(.57+fork*.13),off),tip],true,48+i*13+lane*9+fork*43);
          leaf(bud,at(forward(.59+fork*.15),off+hand*pitch*(1.55+lane*.30)),Math.min(9,pitch*.9),75+(i*6+lane*2+fork)*5);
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
    document.documentElement.classList.add("entry-locked");
  } catch {gate.remove();}
})();
