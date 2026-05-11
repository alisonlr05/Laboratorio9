const styles = /* css */`
  poster-ucr .poster {
    width: 400px;
    background: #C8972B;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 30px 80px rgba(0,0,0,.6);
    position: relative;
  }
  poster-ucr .header {
    background: #C8972B;
    padding: 28px 24px 8px;
    text-align: center;
  }
  poster-ucr .title-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  poster-ucr .title-line {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  poster-ucr .badge {
    display: inline-block;
    font-family: 'Nunito', sans-serif;
    font-weight: 900;
    line-height: 1;
    border-radius: 7px;
    text-transform: uppercase;
    color: #fff;
    opacity: 0;
    animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) forwards;
  }
  poster-ucr .badge-excl-open  { font-size:2rem;  background:transparent; color:#00B4D8; padding:4px 2px;    animation-delay:.05s; }
  poster-ucr .badge-la         { font-size:1.6rem; background:#8B3CA7;    padding:5px 12px 7px;             animation-delay:.15s; }
  poster-ucr .badge-sede-word  { font-size:1.6rem; background:#3EC6E0;    padding:5px 12px 7px;             animation-delay:.28s; }
  poster-ucr .badge-te         { font-size:1.4rem; background:#E63946;    padding:4px 10px 6px;             animation-delay:.42s; }
  poster-ucr .badge-acompana   { font-size:1.6rem; background:#8B3CA7;    padding:5px 14px 7px;             animation-delay:.56s; }
  poster-ucr .badge-excl-close { font-size:2rem;  background:transparent; color:#E63946; padding:4px 2px;   animation-delay:.68s; }

  @keyframes posterSlideIn {
    0%   { opacity:0; transform:translateY(-22px) scale(.7) rotate(-8deg); }
    65%  { transform:translateY(4px) scale(1.08) rotate(2deg); }
    100% { opacity:1; transform:translateY(0) scale(1) rotate(0deg); }
  }
  poster-ucr .badge-la,
  poster-ucr .badge-sede-word,
  poster-ucr .badge-te,
  poster-ucr .badge-acompana {
    animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) forwards,
               badgeShimmer 3s ease-in-out infinite;
  }
  poster-ucr .badge-la        { animation-delay: .15s, .9s; }
  poster-ucr .badge-sede-word { animation-delay: .28s, 1.1s; }
  poster-ucr .badge-te        { animation-delay: .42s, 1.3s; }
  poster-ucr .badge-acompana  { animation-delay: .56s, 1.5s; }

  @keyframes badgeShimmer {
    0%,100% { filter:brightness(1) drop-shadow(0 0 0px transparent); }
    50%     { filter:brightness(1.15) drop-shadow(0 2px 8px rgba(0,0,0,.35)); }
  }
  poster-ucr .badge-excl-open {
    animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) .05s forwards,
               excPulse 1.4s ease-in-out 1s infinite alternate;
  }
  poster-ucr .badge-excl-close {
    animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) .68s forwards,
               excPulse 1.4s ease-in-out 1.3s infinite alternate;
  }
  @keyframes excPulse {
    from { transform:scale(1) rotate(-6deg);  color:#00B4D8; }
    to   { transform:scale(1.3) rotate(6deg); color:#E63946; }
  }
  poster-ucr .subtitle {
    text-align:center;
    padding:16px 28px 4px;
    animation:posterFadeUp .6s .9s both;
  }
  poster-ucr .subtitle p:first-child {
    font-size:1rem; font-weight:600; color:#3d1a5e;
  }
  poster-ucr .subtitle p.stop {
    font-family:'Nunito',sans-serif;
    font-size:1.25rem; font-weight:900;
    color:#8B3CA7; margin-top:2px;
  }
  @keyframes posterFadeUp {
    from { opacity:0; transform:translateY(14px); }
    to   { opacity:1; transform:translateY(0); }
  }
  poster-ucr .qr-section {
    text-align:center; font-size:.6rem;
    color:#3d1a5e; padding:6px 28px 10px;
    animation:posterFadeUp .6s 1.1s both;
  }
  poster-ucr .qr-section img {
    display:block; margin:4px auto 0;
    width:68px; border-radius:6px;
    border:2px solid #8B3CA7;
  }
  poster-ucr .people {
    width:100%; overflow:hidden;
    animation:posterFadeUp .6s 1.2s both;
  }
  poster-ucr .people-img {
    width:65%; display:block; margin:0 auto;
    object-fit:cover; object-position:top;
  }
  poster-ucr .footer {
    background:#1a1a2e; padding:14px 22px;
    display:flex; align-items:center;
    justify-content:space-between; gap:12px;
    animation:posterFadeUp .6s 1.4s both;
  }
  poster-ucr .footer-logo {
    font-family:'Nunito',sans-serif; font-weight:900;
    color:#fff; font-size:1.55rem; letter-spacing:-1px;
  }
  poster-ucr .divider { width:1px; height:32px; background:rgba(255,255,255,.3); }
  poster-ucr .footer-middle { text-align:center; flex:1; }
  poster-ucr .footer-middle span {
    display:block; font-family:'Nunito',sans-serif;
    font-weight:900; color:#00B4D8; font-size:.72rem;
    line-height:1.2; text-transform:uppercase; letter-spacing:.5px;
  }
  poster-ucr .footer-right { text-align:right; }
  poster-ucr .footer-right p { color:rgba(255,255,255,.7); font-size:.68rem; line-height:1.3; }
  poster-ucr .footer-right strong { color:#fff; font-weight:700; }
  poster-ucr .bottom-image-wrap {
    background:#C8972B; padding:0 0 14px;
    text-align:center; animation:posterFadeUp .6s 1.6s both;
  }
  poster-ucr .bottom-image-wrap img {
    width:100%; max-height:150px; object-fit:cover; display:block;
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

class PosterUcr extends HTMLElement {
  connectedCallback() {
    injectStyles("poster-ucr-styles", styles);

    const subtitle   = this.getAttribute("subtitle")    ?? "El respeto no se negocia";
    const stop       = this.getAttribute("stop")        ?? "¡Pará ya de acosar!";
    const qrUrl      = this.getAttribute("qr-url")      ?? "https://ucr.ac.cr";
    const qrText     = this.getAttribute("qr-text")     ?? "Si necesitas ayuda, escanea este QR";
    const peopleImg  = this.getAttribute("people-img")  ?? "ucr.jpg";
    const bottomImg  = this.getAttribute("bottom-img")  ?? "descarga.png";
    const footerSede = this.getAttribute("footer-sede") ?? "Sede de<br/>Guanacaste";

    this.setHTMLUnsafe(/* html */`
      <div class="poster">
        <div class="header">
          <div class="title-block">
            <div class="title-line">
              <span class="badge badge-excl-open">¡</span>
              <span class="badge badge-la">La</span>
              <span class="badge badge-sede-word">Sede</span>
            </div>
            <div class="title-line">
              <span class="badge badge-te">Te</span>
              <span class="badge badge-acompana">Acompaña</span>
              <span class="badge badge-excl-close">!</span>
            </div>
          </div>
        </div>

        <div class="subtitle">
          <p>${subtitle}</p>
          <p class="stop">${stop}</p>
        </div>

        <div class="qr-section">
          <p>${qrText}</p>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(qrUrl)}"
            alt="QR UCR"
          />
        </div>

        <div class="people">
          <img src="${peopleImg}" alt="Personas UCR" class="people-img"/>
        </div>

        <div class="footer">
          <div class="footer-logo">UCR</div>
          <div class="divider"></div>
          <div class="footer-middle">
            <span>UCR</span>
            <span>Libre de</span>
            <span>Acoso Sexual</span>
          </div>
          <div class="divider"></div>
          <div class="footer-right">
            <p><strong>SG</strong></p>
            <p>${footerSede}</p>
          </div>
        </div>

        <div class="bottom-image-wrap">
          <img src="${bottomImg}" alt="Imagen UCR" onerror="this.style.display='none'"/>
        </div>
      </div>
    `);
  }
}

customElements.define("poster-ucr", PosterUcr);
