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
    },
    rrc: {
      label: "BASEBAND RRC/RC | Rs: 100 kBaud | α: 0.35 | BRF: 135 kHz",
      isRRC: true,
      peaks: [
        { pos: 0.27, amp: 0.16, width: 0.01, tag: "-67.5 kHz" },
        { pos: 0.50, amp: 0.82, width: 0.01, tag: "Flat Passband (±32.5 kHz)" },
        { pos: 0.73, amp: 0.16, width: 0.01, tag: "+67.5 kHz" }
      ],
      color: "#c77dff"
    },
    qpsk: {
      label: "LINK LAB 05 | ASK / BPSK / QPSK | α: 0.35 | TX ATTEN: 70 dB | PRBS-15",
      isQPSK: true,
      peaks: [
        { pos: 0.25, amp: 0.65, width: 0.01, tag: "(-1,+1)" },
        { pos: 0.75, amp: 0.65, width: 0.01, tag: "(+1,+1)" }
      ],
      color: "#ff4081"
    },
    pwm: {
      label: "LAB 06 PCM/PWM | Fc: 30 kHz | Fsim: 6 MHz (200 sps) | G.711 μ=255",
      peaks: [
        { pos: 0.12, amp: 0.62, width: 0.014, tag: "Msg 1 kHz" },
        { pos: 0.44, amp: 0.36, width: 0.012, tag: "Fc-fm" },
        { pos: 0.54, amp: 0.84, width: 0.014, tag: "Fc (30 kHz)" },
        { pos: 0.64, amp: 0.36, width: 0.012, tag: "Fc+fm" },
        { pos: 0.84, amp: 0.24, width: 0.016, tag: "2Fc Sidebands" }
      ],
      color: "#38bdf8"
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

      if (cfg.isQPSK) {
        const cx = w * 0.5;
        const cy = h * 0.52;
        const radius = Math.min(w, h) * 0.30;

        ctx.strokeStyle = "rgba(255, 64, 129, 0.25)";
        ctx.beginPath();
        ctx.moveTo(cx - radius * 1.35, cy);
        ctx.lineTo(cx + radius * 1.35, cy);
        ctx.moveTo(cx, cy - radius * 1.35);
        ctx.lineTo(cx, cy + radius * 1.35);
        ctx.stroke();

        const pts = [
          [-1, -1, "(-1,-1)"],
          [1, -1, "(+1,-1)"],
          [-1, 1, "(-1,+1)"],
          [1, 1, "(+1,+1)"]
        ];

        pts.forEach(([sx, sy, lbl], idx) => {
          const px = cx + sx * radius * 0.72;
          const py = cy + sy * radius * 0.72;

          for (let k = 0; k < 22; k++) {
            const angle = k * 2.39996 + t * 1.4 + idx;
            const spread = (0.04 + 0.08 * ((k % 7) / 7)) * radius;
            const jx = px + Math.cos(angle) * spread;
            const jy = py + Math.sin(angle) * spread;
            ctx.fillStyle = "rgba(255, 64, 129, 0.55)";
            ctx.beginPath();
            ctx.arc(jx, jy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = "11px 'Fira Code', monospace";
          ctx.fillStyle = "#ffd1e3";
          ctx.textAlign = "center";
          ctx.fillText(lbl, px, py - 10);
        });

        t += 0.03;
        animId = requestAnimationFrame(draw);
        return;
      }

      // Compute FFT trace
      const bins = 220;
      const baseFloor = h * 0.84;

      ctx.beginPath();
      for (let i = 0; i <= bins; i++) {
        const u = i / bins;
        const x = u * w;

        const noise =
          (Math.sin(i * 1.9 + t * 5.2) * 0.5 +
            Math.cos(i * 3.7 - t * 7.1) * 0.5 +
            (Math.random() - 0.5)) *
          5.5;

        let signal = 0;
        if (cfg.isRRC) {
          const d = Math.abs(u - 0.50);
          const fFlat = 0.11;
          const fStop = 0.23;
          if (d <= fFlat) {
            signal = 0.80 + 0.02 * Math.sin(t * 3 + i * 0.4);
          } else if (d < fStop) {
            const r = (d - fFlat) / (fStop - fFlat);
            signal = 0.80 * 0.5 * (1 + Math.cos(Math.PI * r));
          } else {
            signal = 0.02 * Math.abs(Math.sin((d - fStop) * 55));
          }
        } else {
          for (const p of cfg.peaks) {
            const dist = (u - p.pos) / p.width;
            const burst =
              p.tag.includes("Burst") ? 0.55 + 0.45 * Math.sin(t * 4.5) : 1.0;
            const shimmer = 0.96 + 0.04 * Math.sin(t * 3 + p.pos * 20);
            signal += p.amp * burst * shimmer * Math.exp(-0.5 * dist * dist);
          }
        }

        const y = Math.max(14, baseFloor - signal * (h * 0.72) + noise);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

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