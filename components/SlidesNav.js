class SlidesNav extends HTMLElement {
  #current = 1;

  connectedCallback() {
    // Recoger los slides que ya están dentro del elemento (light DOM)
    this.#addStyles();
    this.#addDots();
    this.#addNav();
    this.#show(1);
  }

  #addStyles() {
    const style = document.createElement("style");
    style.textContent = /* css */`
      slides-nav {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 400px;
      }

      slides-nav .slide-item {
        display: none;
        flex-direction: column;
        align-items: center;
        width: 100%;
      }
      slides-nav .slide-item.active {
        display: flex;
      }

      slides-nav .nav-btn {
        margin-top: 24px;
        padding: 11px 32px;
        border: none;
        border-radius: 50px;
        font-family: 'Nunito', sans-serif;
        font-weight: 900;
        font-size: 0.9rem;
        letter-spacing: 0.5px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: transform 0.18s ease, box-shadow 0.18s ease;
        box-shadow: 0 6px 22px rgba(0,0,0,0.4);
        background: linear-gradient(135deg, #8B3CA7, #3EC6E0);
        color: #fff;
      }
      slides-nav .nav-btn:hover {
        transform: translateY(-2px) scale(1.04);
        box-shadow: 0 10px 28px rgba(0,0,0,0.5);
      }
      slides-nav .nav-btn:active { transform: scale(0.97); }
      slides-nav .nav-btn.back {
        background: linear-gradient(135deg, #152368, #3EC6E0);
      }

      slides-nav .nav-btn svg {
        width: 18px; height: 18px;
        stroke: #fff; fill: none;
        stroke-width: 2.5;
        stroke-linecap: round; stroke-linejoin: round;
        flex-shrink: 0;
      }

      slides-nav .dots {
        display: flex;
        gap: 8px;
        margin-top: 16px;
      }
      slides-nav .dot {
        width: 8px; height: 8px;
        border-radius: 50%;
        background: rgba(255,255,255,0.25);
        transition: background 0.3s, transform 0.3s;
        cursor: pointer;
      }
      slides-nav .dot.active {
        background: #3EC6E0;
        transform: scale(1.3);
      }
    `;
    this.prepend(style);
  }

  #addDots() {
    const slides = this.querySelectorAll(".slide-item");
    const dots = document.createElement("div");
    dots.className = "dots";
    slides.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.className = "dot";
      dot.addEventListener("click", () => this.#show(i + 1));
      dots.append(dot);
    });
    this.append(dots);
  }

  #addNav() {
    const slides = this.querySelectorAll(".slide-item");
    const ARROW_NEXT = `<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="20" y2="12"/><polyline points="13 5 20 12 13 19"/></svg>`;
    const ARROW_PREV = `<svg viewBox="0 0 24 24"><line x1="21" y1="12" x2="4" y2="12"/><polyline points="11 19 4 12 11 5"/></svg>`;

    slides.forEach((slide, i) => {
      const slideNum = i + 1;
      const nextLabel = slide.getAttribute("data-next") ?? "Siguiente";
      const prevLabel = slide.getAttribute("data-prev") ?? "Volver";

      if (slideNum < slides.length) {
        const btn = document.createElement("button");
        btn.className = "nav-btn";
        btn.innerHTML = `${nextLabel} ${ARROW_NEXT}`;
        btn.addEventListener("click", () => this.#show(slideNum + 1));
        slide.append(btn);
      }
      if (slideNum > 1) {
        const btn = document.createElement("button");
        btn.className = "nav-btn back";
        btn.innerHTML = `${ARROW_PREV} ${prevLabel}`;
        btn.addEventListener("click", () => this.#show(slideNum - 1));
        slide.prepend(btn);
      }
    });
  }

  #show(n) {
    this.#current = n;
    const slides = this.querySelectorAll(".slide-item");
    const dots   = this.querySelectorAll(".dot");

    slides.forEach((s, i) => s.classList.toggle("active", i + 1 === n));
    dots.forEach((d, i)   => d.classList.toggle("active", i + 1 === n));
  }
}

customElements.define("slides-nav", SlidesNav);
