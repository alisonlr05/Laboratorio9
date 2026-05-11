const styles = /* css */`
  sign-ucr .pole-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  sign-ucr .pole-top {
    width: 18px; height: 60px;
    background: linear-gradient(to right, #1a1a1a, #3a3a3a, #1a1a1a);
    border-radius: 4px 4px 0 0;
  }
  sign-ucr .pole-bottom {
    width: 18px; height: 120px;
    background: linear-gradient(to right, #1a1a1a, #3a3a3a, #1a1a1a);
    border-radius: 0 0 4px 4px;
  }
  sign-ucr .sign {
    width: 340px;
    border-radius: 10px;
    overflow: hidden;
    box-shadow:
      0 8px 32px rgba(0,0,0,.55),
      0 2px 8px rgba(0,0,0,.35),
      inset 0 1px 0 rgba(255,255,255,.08);
    position: relative;
    animation: signDrop .7s cubic-bezier(.22,1,.36,1) both;
  }
  @keyframes signDrop {
    from { transform:translateY(-30px) scale(.97); opacity:0; }
    to   { transform:translateY(0) scale(1); opacity:1; }
  }
  sign-ucr .sign-body {
    background: linear-gradient(160deg, #1a2e6e 0%, #152368 60%, #0f1a50 100%);
    position: relative;
  }
  sign-ucr .sign-body::before {
    content:'';
    position:absolute; inset:0;
    background:radial-gradient(ellipse at 30% 0%, rgba(255,255,255,.06) 0%, transparent 60%);
    pointer-events:none;
  }
  sign-ucr .sign-row {
    display:flex; align-items:center;
    justify-content:space-between;
    padding:14px 22px;
    border-bottom:1px solid rgba(255,255,255,.10);
    position:relative;
    transition:background .25s ease;
  }
  sign-ucr .sign-row:last-child { border-bottom:none; }
  sign-ucr .sign-row:hover { background:rgba(255,255,255,.06); }
  sign-ucr .row-label {
    color:#fff; font-family:'Barlow',sans-serif;
    font-size:15.5px; font-weight:500;
    letter-spacing:.02em; line-height:1.35;
    text-shadow:0 1px 4px rgba(0,0,0,.4);
    flex:1;
  }
  sign-ucr .arrow-wrap {
    width:32px; height:32px;
    display:flex; align-items:center; justify-content:center;
    flex-shrink:0; margin-left:12px;
  }
  sign-ucr .arrow {
    width:26px; height:26px;
    fill:none;
    stroke:#c8d0e8;
    stroke-width:2.5;
    stroke-linecap:round;
    stroke-linejoin:round;
    filter:drop-shadow(0 0 3px rgba(180,200,255,.4));
    animation:arrowPulse 1.8s ease-in-out var(--row-delay, 0s) infinite;
  }
  @keyframes arrowPulse {
    0%   { transform:translateX(0);   opacity:.7;  stroke:#c8d0e8; }
    40%  { transform:translateX(6px); opacity:1;   stroke:#ffffff; filter:drop-shadow(0 0 6px rgba(200,220,255,.85)); }
    70%  { transform:translateX(3px); opacity:.85; }
    100% { transform:translateX(0);   opacity:.7;  stroke:#c8d0e8; }
  }
  sign-ucr .sign-row:hover .arrow {
    animation-play-state:paused;
    stroke:#ffffff;
    transform:translateX(6px);
    filter:drop-shadow(0 0 8px rgba(200,220,255,1));
  }
  sign-ucr .sign-footer {
    background:linear-gradient(180deg, #b0b8c8 0%, #d0d8e4 40%, #b8c0ce 100%);
    padding:12px 22px;
    display:flex; align-items:center; justify-content:center;
    border-top:2px solid rgba(255,255,255,.35);
  }
  sign-ucr .ucr-logo {
    font-family:'Barlow',sans-serif;
    font-size:22px; font-weight:700;
    letter-spacing:.12em; color:#1a2e6e;
    text-shadow:0 1px 2px rgba(255,255,255,.5);
  }
  sign-ucr .screw {
    position:absolute; top:10px; right:10px;
    width:7px; height:7px; border-radius:50%;
    background:radial-gradient(circle at 35% 35%, #aab0c0, #667080);
    box-shadow:inset 0 1px 2px rgba(0,0,0,.4);
    z-index:1;
  }
  sign-ucr .screw::after {
    content:''; position:absolute;
    top:50%; left:50%;
    transform:translate(-50%,-50%) rotate(45deg);
    width:5px; height:1px; background:rgba(0,0,0,.3);
  }
`;

function injectStyles(id, css) {
  if (!document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id;
    el.textContent = css;
    document.head.append(el);
  }
}

const DEFAULT_ROWS = [
  "Aulas 5, 6, 7",
  "Apoyo Informático",
  "Servidores",
  "Laboratorio 1 y 2",
  "Coordinación<br>Informática Empresarial"
];

class SignUcr extends HTMLElement {
  get #rows() {
    try {
      return JSON.parse(this.getAttribute("rows"));
    } catch {
      return DEFAULT_ROWS;
    }
  }

  #buildRows() {
    return this.#rows.map((label, i) => {
      const delay = `${i * 0.3}s`;
      return /* html */`
        <div class="sign-row" style="--row-delay:${delay}">
          <span class="row-label">${label}</span>
          <div class="arrow-wrap">
            <svg class="arrow" viewBox="0 0 24 24"
                 fill="none" stroke="#c8d0e8"
                 stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="20" y2="12"/>
              <polyline points="13 5 20 12 13 19"/>
            </svg>
          </div>
        </div>
      `;
    }).join("");
  }

  connectedCallback() {
    injectStyles("sign-ucr-styles", styles);

    this.setHTMLUnsafe(/* html */`
      <div class="pole-wrapper">
        <div class="pole-top"></div>

        <div class="sign">
          <div class="screw"></div>
          <div class="sign-body">
            ${this.#buildRows()}
          </div>
          <div class="sign-footer">
            <span class="ucr-logo">UCR</span>
          </div>
        </div>

        <div class="pole-bottom"></div>
      </div>
    `);
  }
}

customElements.define("sign-ucr", SignUcr);
