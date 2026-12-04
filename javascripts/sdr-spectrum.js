(function () {
  let animId = null;

  const MODES = {
    gsm: {
      label: "CENTER: 952.5 MHz | SPAN: 20 MHz | RBW: 10 kHz | GSM-900 DL",
      peaks: [
        { pos: 0.18, amp: 0.42, width: 0.015, tag: "ARFCN 85" },
        { pos: 0.34, amp: 0.78, width: 0.016, tag: "BCCH 952.1 MHz" },
        { pos: 0.50, amp: 0.84, width: 0.017, tag: "BCCH 952.8 MHz" },
        { pos: 0.68, amp: 0.52, width: 0.014, tag: "TCH Burst" },
        { pos: 0.84, amp: 0.36, width: 0.015, tag: "ARFCN 124" }
      ],
      color: "#00e5ff"
    },
    imd: {
      label: "CENTER: 434.0 MHz | TWO-TONE TEST | f1=+300 kHz, f2=+400 kHz",
      peaks: [
        { pos: 0.28, amp: 0.36, width: 0.010, tag: "2f1-f2 (IMD3)" },
        { pos: 0.43, amp: 0.86, width: 0.011, tag: "f1 (+300 kHz)" },
        { pos: 0.57, amp: 0.85, width: 0.011, tag: "f2 (+400 kHz)" },
        { pos: 0.72, amp: 0.34, width: 0.010, tag: "2f2-f1 (IMD3)" }
      ],
      color: "#00e676"
    },
    mpx: {
      label: "BASEBAND MPX: 0–65 kHz | Fs: 240 kHz | PILOT 19 kHz + RDS 57 kHz",
      peaks: [
        { pos: 0.14, amp: 0.72, width: 0.075, tag: "L+R Mono (0-15k)" },
        { pos: 0.31, amp: 0.68, width: 0.008, tag: "19 kHz Pilot" },
        { pos: 0.58, amp: 0.55, width: 0.095, tag: "L-R Stereo (38k)" },
        { pos: 0.86, amp: 0.42, width: 0.022, tag: "57 kHz RDS" }
      ],
      color: "#ffab00"
    }
  };

  function initSpectrum() {
    if (animId) cancelAnimationFrame(animId);

    const canvas = document.getElementById("sdr-spectrum-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const readout = document.getElementById("sdr-scope-readout");
    const buttons = document.querySelectorAll(".sdr-mode-btn");

    let currentMode = "gsm";
    let t = 0;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentMode = btn.getAttribute("data-mode") || "gsm";
        if (readout && MODES[currentMode]) {
          readout.textContent = MODES[currentMode].label;
        }
      });
    });

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(140, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cfg = MODES[currentMode];

      ctx.fillStyle = "#04080d";
      ctx.fillRect(0, 0, w, h);

      // Graticule grid
      ctx.strokeStyle = "rgba(0, 229, 255, 0.09)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 6; i++) {
        const y = (h / 6) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let j = 1; j < 10; j++) {
        const x = (w / 10) * j;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Compute FFT trace
      const bins = 220;
      const baseFloor = h * 0.84;

      ctx.beginPath();
      for (let i = 0; i <= bins; i++) {
        const u = i / bins;
        const x = u * w;

        // Thermal noise floor jitter
        const noise =
          (Math.sin(i * 1.9 + t * 5.2) * 0.5 +
            Math.cos(i * 3.7 - t * 7.1) * 0.5 +
            (Math.random() - 0.5)) *
          5.5;

        let signal = 0;
        for (const p of cfg.peaks) {
          const dist = (u - p.pos) / p.width;
          const burst =
            p.tag.includes("Burst") ? 0.55 + 0.45 * Math.sin(t * 4.5) : 1.0;
          const shimmer = 0.96 + 0.04 * Math.sin(t * 3 + p.pos * 20);
          signal += p.amp * burst * shimmer * Math.exp(-0.5 * dist * dist);
        }

        const y = Math.max(14, baseFloor - signal * (h * 0.72) + noise);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Area glow fill
      ctx.strokeStyle = cfg.color;
      ctx.lineWidth = 2;
      ctx.shadowColor = cfg.color;
      ctx.shadowBlur = 8;
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, cfg.color + "44");
      grad.addColorStop(1, "rgba(4, 8, 13, 0.02)");
      ctx.fillStyle = grad;
      ctx.fill();

      // Peak markers
      ctx.font = "11px 'Fira Code', monospace";
      ctx.fillStyle = "#cfe8f3";
      ctx.textAlign = "center";
      for (const p of cfg.peaks) {
        const px = p.pos * w;
        const py = Math.max(16, baseFloor - p.amp * (h * 0.72) - 8);
        ctx.fillText(p.tag, px, py);
      }

      t += 0.03;
      animId = requestAnimationFrame(draw);
    }

    draw();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initSpectrum);
  } else {
    window.addEventListener("DOMContentLoaded", initSpectrum);
  }
})();