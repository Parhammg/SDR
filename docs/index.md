---
hide:
  - navigation
  - toc
---

<div class="sdr-hero">
  <div class="sdr-hero-top">
    <span class="sdr-badge">ADALM-PLUTO LINK READY · TEAM-01</span>
    <span class="sdr-ip-tag">192.168.1.10 // ZYNQ-7010 + AD9363</span>
  </div>

  <h1>Software Defined Radio Laboratory</h1>
  <p class="sdr-hero-sub">
    Official RF measurement archive and downloadable PDF report vault for <strong>Team-01</strong>
    at the Department of Electrical Engineering—covering wideband spectrum monitoring, receiver noise
    figure &amp; nonlinearity, and FM stereo/RDS decoding.
  </p>

  <div class="sdr-scope-wrap">
    <div class="sdr-scope-bar">
      <span id="sdr-scope-readout">CENTER: 952.5 MHz | SPAN: 20 MHz | RBW: 10 kHz | GSM-900 DL</span>
      <div class="sdr-mode-btns">
        <button class="sdr-mode-btn active" data-mode="gsm">Lab 01 · GSM-900</button>
        <button class="sdr-mode-btn" data-mode="imd">Lab 02 · IMD3</button>
        <button class="sdr-mode-btn" data-mode="mpx">Lab 03 · FM MPX</button>
      </div>
    </div>
    <canvas id="sdr-spectrum-canvas"></canvas>
  </div>
</div>

<div class="sdr-telemetry">
  <div class="sdr-stat">
    <div class="sdr-stat-label">RF Transceiver</div>
    <div class="sdr-stat-val">ADI AD9363</div>
  </div>
  <div class="sdr-stat">
    <div class="sdr-stat-label">Tuning Range</div>
    <div class="sdr-stat-val">325 MHz – 3.8 GHz</div>
  </div>
  <div class="sdr-stat">
    <div class="sdr-stat-label">Reference TCXO</div>
    <div class="sdr-stat-val">±25 ppm</div>
  </div>
  <div class="sdr-stat">
    <div class="sdr-stat-label">DSP Stack</div>
    <div class="sdr-stat-val">GNU Radio 3.10+</div>
  </div>
</div>

## :material-file-pdf-box: Laboratory PDF Vault

<div class="sdr-lab-grid" markdown>

<div class="sdr-card" markdown>
  <div>
    <div class="sdr-card-head">
      <span class="sdr-freq-pill">433 / 900 MHz</span>
      <span class="status-live">PDF Ready</span>
    </div>
    <h3>Lab 01 · RF Spectrum Monitoring</h3>
    <p>Wideband spectrum sweeping, zero-IF quadrature I/Q loopback tests, LO-shift peak classification, ISM key-fob bursts, and GSM-900 cellular band mapping.</p>
    <div class="sdr-card-tags">
      <span class="sdr-tag">I/Q Loopback</span>
      <span class="sdr-tag">GSM-900</span>
      <span class="sdr-tag">Welch PSD</span>
    </div>
  </div>
  <div class="sdr-card-actions" markdown>
    [:material-download: Lab 01 Report](Lab1/lab01_report.pdf){ .md-button .md-button--primary target="_blank" }
  </div>
</div>

<div class="sdr-card" markdown>
  <div>
    <div class="sdr-card-head">
      <span class="sdr-freq-pill">NF · P1dB · IIP3</span>
      <span class="status-live">PDFs Ready</span>
    </div>
    <h3>Lab 02 · Noise Figure & Nonlinearity</h3>
    <p>Y-Factor vs. direct noise figure calibration, single-tone gain compression, two-tone intermodulation distortion, SFDR trade-offs, and 1.7 GHz antenna sweep.</p>
    <div class="sdr-card-tags">
      <span class="sdr-tag">Y-Factor</span>
      <span class="sdr-tag">SFDR 33.8 dB</span>
      <span class="sdr-tag">Antenna Sweep</span>
    </div>
  </div>
  <div class="sdr-card-actions" markdown>
    [:material-file-pdf-box: Pre-Lab](Lab2/lab02_prelab.pdf){ .md-button target="_blank" }
    [:material-download: Full Report](Lab2/lab02_report.pdf){ .md-button .md-button--primary target="_blank" }
  </div>
</div>

<div class="sdr-card" markdown>
  <div>
    <div class="sdr-card-head">
      <span class="sdr-freq-pill">88–108 MHz · MPX</span>
      <span class="status-pending">Part 1 & 2 Ready</span>
    </div>
    <h3>Lab 03 · FM Radio, Stereo MPX & RDS</h3>
    <p>Coherent PLL vs. quadrature discriminator demodulation, Bessel carrier nulls, 19 kHz pilot recovery, 38 kHz stereo separation, and 57 kHz RDS decoding.</p>
    <div class="sdr-card-tags">
      <span class="sdr-tag">Bessel Nulls</span>
      <span class="sdr-tag">19/38 kHz MPX</span>
      <span class="sdr-tag">gr-rds</span>
    </div>
  </div>
  <div class="sdr-card-actions" markdown>
    [:material-file-pdf-box: Part 1 Pre-Lab](Lab3/PreLAB3.pdf){ .md-button target="_blank" }
    [:material-download: Part 2 Pre-Lab](Lab3/PreLab3_Session2.pdf){ .md-button .md-button--primary target="_blank" }
  </div>
</div>

</div>

## :material-chip: Signal Chain & Testbench Architecture

```mermaid
graph LR
    subgraph PC["Host Workstation (GNU Radio 3.10+)"]
        direction TB
        A[Python 3 · NumPy / SciPy] <--> B[libiio & pyadi-iio]
    end

    subgraph SDR["ADALM-Pluto (Xilinx Zynq-7010)"]
        direction TB
        C[AD9363 RF Transceiver]
    end

    B <==>|Static IP 192.168.1.10<br/>LAN / USB| C
    C -->|TX · 325 MHz – 3.8 GHz| D((TX Ant))
    E((RX Ant)) -->|RX · 325 MHz – 3.8 GHz| C

    classDef hardware fill:#0b1929,stroke:#00e5ff,stroke-width:2px,color:#e6f1ff;
    classDef host fill:#111827,stroke:#00e676,stroke-width:1.5px,color:#e6f1ff;
    class SDR hardware;
    class PC host;