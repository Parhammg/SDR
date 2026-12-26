---
hide:
- navigation
- toc
---

<div class="sdr-hero">
<div class="sdr-hero-top">
<span class="sdr-badge">SDR LABORATORY · TEAM-01</span>
<span class="sdr-ip-tag">RF MEASUREMENT ARCHIVE // PDF VAULT</span>
</div>
<h1>Software Defined Radio Laboratory</h1>
<p class="sdr-hero-sub">Official documentation portal and downloadable PDF report vault for <strong>Team-01</strong> at the Department of Electrical Engineering—covering wideband spectrum monitoring, receiver noise figure &amp; nonlinearity, FM stereo/RDS decoding, RRC pulse shaping, ASK/BPSK/QPSK links, and PCM/PWM baseband coding.</p>
<div class="sdr-scope-wrap">
<div class="sdr-scope-bar">
<span id="sdr-scope-readout">CENTER: 952.5 MHz | SPAN: 20 MHz | RBW: 10 kHz | GSM-900 DL</span>
<div class="sdr-mode-btns">
<button type="button" class="sdr-mode-btn active" data-mode="gsm">Lab 01 · GSM-900</button>
<button type="button" class="sdr-mode-btn" data-mode="imd">Lab 02 · IMD3</button>
<button type="button" class="sdr-mode-btn" data-mode="mpx">Lab 03 · FM MPX</button>
<button type="button" class="sdr-mode-btn" data-mode="rrc">Lab 04 · RRC Pulse</button>
<button type="button" class="sdr-mode-btn" data-mode="qpsk">Lab 05 · QPSK Const.</button>
<button type="button" class="sdr-mode-btn" data-mode="pwm">Lab 06 · PWM Spec.</button>
</div>
</div>
<canvas id="sdr-spectrum-canvas"></canvas>
</div>
</div>

## :material-file-pdf-box: Laboratory PDF Vault

<div class="sdr-lab-grid">
<div class="sdr-card">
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
<div class="sdr-card-actions">
<a class="md-button md-button--primary" href="Lab1/lab01_report.pdf" target="_blank">Download Lab 01 Report (PDF)</a>
</div>
</div>
<div class="sdr-card">
<div>
<div class="sdr-card-head">
<span class="sdr-freq-pill">NF · P1dB · IIP3</span>
<span class="status-live">PDFs Ready</span>
</div>
<h3>Lab 02 · Noise Figure &amp; Nonlinearity</h3>
<p>Y-Factor vs. direct noise figure calibration, single-tone gain compression, two-tone intermodulation distortion, SFDR trade-offs, and 1.7 GHz antenna sweep.</p>
<div class="sdr-card-tags">
<span class="sdr-tag">Y-Factor</span>
<span class="sdr-tag">SFDR 33.8 dB</span>
<span class="sdr-tag">Antenna Sweep</span>
</div>
</div>
<div class="sdr-card-actions">
<a class="md-button" href="Lab2/lab02_prelab.pdf" target="_blank">Pre-Lab (PDF)</a>
<a class="md-button md-button--primary" href="Lab2/lab02_report.pdf" target="_blank">Full Report (PDF)</a>
</div>
</div>
<div class="sdr-card">
<div>
<div class="sdr-card-head">
<span class="sdr-freq-pill">88–108 MHz · MPX</span>
<span class="status-live">All PDFs Ready</span>
</div>
<h3>Lab 03 · FM Radio, Stereo MPX &amp; RDS</h3>
<p>Coherent PLL vs. quadrature discriminator demodulation, Bessel carrier nulls (2405 &amp; 5520 Hz), 19 kHz pilot recovery, 38 kHz stereo separation, and 57 kHz RDS decoding.</p>
<div class="sdr-card-tags">
<span class="sdr-tag">Bessel Nulls</span>
<span class="sdr-tag">PLL Threshold</span>
<span class="sdr-tag">19/38 kHz MPX</span>
<span class="sdr-tag">gr-rds</span>
</div>
</div>
<div class="sdr-card-actions">
<a class="md-button" href="Lab3/PreLAB3.pdf" target="_blank">Part 1 Pre-Lab</a>
<a class="md-button md-button--primary" href="Lab3/SDR_Lab3_Part1.pdf" target="_blank">Part 1 Report</a>
<a class="md-button" href="Lab3/PreLab3_Session2.pdf" target="_blank">Part 2 Pre-Lab</a>
<a class="md-button md-button--primary" href="Lab3/Lab3_Part2_Report.pdf" target="_blank">Part 2 Report</a>
</div>
</div>
<div class="sdr-card">
<div>
<div class="sdr-card-head">
<span class="sdr-freq-pill">100 kBaud · α=0.35</span>
<span class="status-live">PDFs Ready</span>
</div>
<h3>Lab 04 · Pulse Shaping &amp; Matched Filtering</h3>
<p>Nyquist zero-ISI criterion, Root Raised Cosine (RRC) TX/RX partitioning, optimal matched filtering, occupied bandwidth (135 kHz), and eye-diagram opening across α and filter span.</p>
<div class="sdr-card-tags">
<span class="sdr-tag">RRC / RC</span>
<span class="sdr-tag">Zero-ISI</span>
<span class="sdr-tag">Matched Filter</span>
<span class="sdr-tag">Eye Diagram</span>
</div>
</div>
<div class="sdr-card-actions">
<a class="md-button" href="Lab4/lab04_prelab.pdf" target="_blank">Pre-Lab (PDF)</a>
<a class="md-button md-button--primary" href="Lab4/lab04_report.pdf" target="_blank">Download Report (PDF)</a>
</div>
</div>
<div class="sdr-card">
<div>
<div class="sdr-card-head">
<span class="sdr-freq-pill">ASK · BPSK · QPSK</span>
<span class="status-live">PDFs Ready</span>
</div>
<h3>Lab 05 · ASK, BPSK &amp; QPSK Links</h3>
<p>Digital modulation BER curves, coherent vs. envelope detection, 3 dB BPSK/ASK spacing advantage, differential encoding against phase ambiguity, PRBS-15 error testing, and <code>ab05_sim_const.grc</code>.</p>
<div class="sdr-card-tags">
<span class="sdr-tag">BPSK / QPSK</span>
<span class="sdr-tag">Eb/N0 BER</span>
<span class="sdr-tag">Diff. Coding</span>
<span class="sdr-tag">PRBS-15</span>
</div>
</div>
<div class="sdr-card-actions">
<a class="md-button" href="Lab5/lab05_prelab.pdf" target="_blank">Pre-Lab (PDF)</a>
<a class="md-button md-button--primary" href="Lab5/lab05_report.pdf" target="_blank">Download Report (PDF)</a>
</div>
</div>
<div class="sdr-card">
<div>
<div class="sdr-card-head">
<span class="sdr-freq-pill">PCM · DPCM · PWM</span>
<span class="status-pending">Pre-Lab Ready</span>
</div>
<h3>Lab 06 · PCM, Companding &amp; PWM</h3>
<p>Uniform PCM SQNR &amp; bit-rate trade-offs, G.711 μ-law/A-law companding, DPCM feedback prediction, natural PWM Bessel sidebands, and <code>f_sim / f_c</code> timing resolution.</p>
<div class="sdr-card-tags">
<span class="sdr-tag">Linear PCM</span>
<span class="sdr-tag">μ-law G.711</span>
<span class="sdr-tag">DPCM</span>
<span class="sdr-tag">PWM Spectrum</span>
</div>
</div>
<div class="sdr-card-actions">
<a class="md-button md-button--primary" href="Lab6/lab06_prelab.pdf" target="_blank">Download Pre-Lab (PDF)</a>
</div>
</div>
</div>

## :material-account-group: Course &amp; Team Identity

<div class="sdr-team-card">
<div class="sdr-team-item">
<strong>Team-01 Members</strong>
Seyedparham Moghaddasi &amp; Amirali Rajaee
</div>
<div class="sdr-team-item">
<strong>Instructor</strong>
Dr. Seyed Mohammad Karbasi
</div>
<div class="sdr-team-item">
<strong>Teaching Assistants</strong>
Ali Aghaei, Fatemeh Pourhassan, Ali Majlesi
</div>
<div class="sdr-team-item">
<strong>Department</strong>
Electrical Engineering — SDR Laboratory
</div>
</div>