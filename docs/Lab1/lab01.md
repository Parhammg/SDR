<p class="kicker">SOFTWARE DEFINED RADIO LABORATORY · EXPERIMENT 01</p>

# RF Spectrum Monitoring

<p class="byline">SeyedParham Moghaddasi and Amirali Rajai · Team 01<br>Archived acquisitions on 1 and 8 November 2026</p>

[Download the lab report (PDF)](SDR_Lab1_report.pdf){ .md-button .report-download download="SDR_Lab1_report.pdf" }

The ADALM-Pluto recorded a 433.935 MHz key-fob signal, GSM900 downlink carriers and bursty GSM900 uplink activity. The key-fob recording contains 102 complete packets with a median duration of 26.8 ms and a median repetition interval of 34.7 ms. GSM frequency-correction bursts place the receiver's indicated frequency about 2.86 ppm high. The loopback screenshots show that changing the RX LO leaves the principal RF label near 434.250 MHz.

## 1. Setup and spectrum monitoring

The AD9363 is a direct-conversion transceiver. RX1 feeds an LNA, quadrature mixers, analog low-pass filters, 12-bit I/Q ADCs and digital decimation. The Zynq transfers the complex samples to GNU Radio over IIO. The bench configuration uses USB for power and LAN for samples (`ip:192.168.1.10`, laptop `192.168.1.20`). In receive mode the antenna is on RX1. The loopback uses a cable from TX1 to RX1. [Lab manual, pp. 1–7](lab_01_spectrum_final_v2.pdf) · [Analog Devices Pluto documentation](https://developer.analog.com/docs/system-level/solutions/platforms/pluto/index.html)

| Setup item | Flowgraph or archived evidence |
|---|---|
| RX chain | Pluto source → QT frequency, waterfall and time sinks, plus the I/Q recorder. Both frequency displays use `f_tune = int(fc + lo_shift)`. |
| Initial requested settings | 945 MHz, 2.6 MS/s, 20 dB manual RX gain and `lo_shift = 0`. Other rates are 5, 10 and 20 MS/s. Quadrature, RF DC and BB DC corrections are enabled. |
| RX bandwidth | GRC specifies Off and 20 MHz. The installed 3.10.12 RX template omits a bandwidth setter. A device readback is needed to establish the actual RF bandwidth. |
| Working gain | Both 20 MS/s downlink screenshots show 30 dB. The 943.49 and 951.99 MHz captures at 30 dB peak at 0.198 and 0.271 in either I or Q, below the lab's 0.5 target. |
| Device and retune evidence | The saved settings and filenames give requested values. Unit model, firmware, serial, actual LO range and IIO readback are pending. The 945→947 MHz test should move the axis by 2 MHz while preserving RF labels. The 947 MHz screenshot is missing. |

<figure class="two setup" markdown="span">
![945 MHz, 2.6 MS/s live waterfall](images/2.6.jpg.jpg)
![945 MHz, 20 MS/s live waterfall](images/20.jpg.jpg)
![Saved receiver I and Q amplitude trace](images/gain_kari.jpg.jpg)
<figcaption><b>Figure 1.</b> Initial live views at 2.6 and 20 MS/s, then the saved time trace. At 945 MHz, the nominal displayed intervals are 943.7–946.3 MHz and 935–955 MHz. The time trace shows I and Q amplitudes within ±0.5 in that snapshot.</figcaption>
</figure>

**Q1. Reliable span and sweep step.** The lab labels a complex FFT bin as RF = RX LO + baseband frequency. At an FFT size of 1,024 the bin widths are 2.54 and 19.53 kHz at 2.6 and 20 MS/s. Receiver filters and noise shaping affect the edges, while residual DC can affect the center. In quiet capture F, 5%-of-rate bins yield a median central floor of −126.5 dBFS/Hz. The outer bins are near −119.2 dBFS/Hz, 7.3 dB higher. The contiguous region within 3 dB of the central floor spans −0.40 to +0.40 times the sample rate. This gives a noise-flatness estimate of **80%** and supports 16 MHz steps at 20 MS/s. The full FFT displays overlap by 4 MHz. The retained 16 MHz spans meet at their boundaries. This test characterizes noise flatness on capture F at 2.6 MS/s. A swept reference tone would quantify gain flatness across each rate.

**Recording check.** The initial file contains 8,454,144 samples (67,633,152 bytes), or 3.252 s at 2.6 MS/s. The remaining seven files each contain 10,000,000 samples (80,000,000 bytes). Each satisfies size = 8 × sample count. The draft's “about two seconds” was a procedure target with no matching saved capture. See the [logbook](log.md) for the file inventory.

<div class="page-break"></div>

## 2. Cabled loopback and LO shift

The TX branch generates a complex tone of amplitude 0.5 at 2.6 MS/s and upconverts it around 434.000 MHz. The RX LO is 434 MHz plus `lo_shift`. The flowgraph starts at 60 dB TX attenuation and 10 dB RX gain, with attenuation limited to 40–89 dB. Based on the manual's +7 dBm TX maximum, the conservative input budgets before cable loss are −53 dBm at 60 dB and −33 dBm at 40 dB, both below the lab's −10 dBm ceiling. The experiment calls for a cable-only TX path and stopping the graph before changing the cable. [Lab manual, pp. 2 and 8–12](lab_01_spectrum_final_v2.pdf)

<figure class="two loop" markdown="span">
![Positive 250 kHz tone on the right side of the waterfall](images/fc+ftx.png)
![Negative 250 kHz tone on the left side of the waterfall](images/-250.png)
![Spectrum with 0 kHz RX LO shift](images/0.png)
![Spectrum with 100 kHz RX LO shift](images/100k.png)
![Spectrum with 200 kHz RX LO shift](images/200k.png)
![Spectrum with negative 200 kHz RX LO shift](images/-200k.png)
<figcaption><b>Figure 2.</b> Original loopback displays. Upper row shows the ±250 kHz sign test. The next two rows show shifts of 0, +100, +200 and −200 kHz from left to right. The saved negative shift differs from the assigned −100 kHz.</figcaption>
</figure>

**Q3. Signed frequencies in I/Q.** I and Q are sampled in quadrature. The positive and negative complex tones rotate in opposite directions and appear at 434.250 MHz on the right and 433.750 MHz on the left. Sampling I alone produces the same cosine for either sign, with symmetric FFT peaks at ±250 kHz. The zero-shift positive tone is about −55 dBFS on the display.

**Q4. Peak labels and slopes.** Display labels below were read against the tick marks. Values are approximate, particularly for weak peaks near the noise floor. The 433.996 MHz annotation in the +100 kHz image is a cursor readout. The main line itself aligns with 434.250 MHz.

| RX LO shift (kHz) | Main (MHz) | Other discernible peaks (MHz) |
|---:|---:|---|
| 0 | 434.250 | Main dominates. Small features near the center and mirror are close to the noise floor. |
| +100 | 434.250 | 433.850, 434.000, 434.100, 434.650 |
| +200 | 434.250 | 433.450, 434.000, 434.200, 435.050, plus weak features near 433.69 and 434.14 |
| −200 | 434.250 | 433.450, 433.800, 434.000 |

The fixed line at 434.250 MHz has slope 0 and is the known RF input. The weak line near 434.000 MHz also has slope 0, consistent with TX LO leakage at RX1. Peaks near 434.100, 434.200 and 433.800 MHz follow the RX LO with slope +1, consistent with residual DC. A TX-side image at 433.750 MHz would stay fixed. A receiver I/Q mirror obeys *f*<sub>image</sub> = 2 × RX LO − *f*<sub>RF</sub> and has slope +2, with predicted labels of 433.750, 433.950, 434.150 and 433.350 MHz in the four rows. The weak +200 kHz feature near 434.14 MHz is a possible match. The prominent moving spurs have approximate slopes +4 and −4 in the positive-shift views, with the +4 branch consistent with 433.45 MHz at −200 kHz. Their motion indicates tuning-dependent artifacts. The screenshots leave their mechanism unresolved.

**Q5. Common-reference cancellation.** If both synthesizers and the sample clock share a scale factor (1 + ε), the physical beat frequency is (250 kHz − `lo_shift`) × (1 + ε). Dividing by the actual sample rate to obtain cycles/sample cancels the factor. The software then uses nominal sample rate and adds the nominal RX LO, so the RF label stays 434.250 MHz. An independent GSM base station has its own reference, so the same cancellation does not apply. The required +100 kHz-shift loopback I/Q file is missing. The 2.54 kHz display bins bound the screenshot comparison, while sub-bin loopback estimation and a raw spur classification remain pending. The optional DC correction toggle comparison was unrecorded.

<div class="page-break"></div>

## 3. Band scans and signal identification

For 20 MS/s survey steps, the manual specifies a 1,024-point Blackman–Harris FFT, averaging off, Max Hold for 15–20 s per step and clearing it on retune. The 943 and 959 MHz screenshots show their requested rate, centers and 30 dB gain. Their Max Hold checkboxes are clear, so they document live waterfall views. Offline Max Hold comes from the archived recordings and their actual durations. [Lab manual, pp. 12–14](lab_01_spectrum_final_v2.pdf)

| Band | Required tuning | Evidence and results |
|---|---|---|
| A · 88–108 MHz | Optional 96 and 112 MHz steps with extended tuning | No FM acquisition in the archive. Pluto's documented default LO range is 325–3,800 MHz. The unit's range was unrecorded. |
| B · 430–440 MHz | 435 MHz at 20 MS/s, then 434.5 MHz at 2.6 MS/s | Live Max Hold and a 3.846 s file at 435 MHz and 2.6 MS/s. The draft describes 434.5 MHz for the live step. The 20 MS/s Band B evidence is missing. |
| C · 935–960 MHz | 943 and 959 MHz at 20 MS/s, retained spans 935–951 and 951–967 MHz | Both live steps are present. Narrow continuous and intermittent GSM channels coexist with persistent several-MHz-wide blocks in the first view. |
| C-2 · 890–915 MHz | 898 and 914 MHz at 20 MS/s, retained spans 890–906 and 906–922 MHz | The 914 MHz file and a focused 907.99 MHz capture are present. The 898 MHz step and time-aligned call log are missing. |

<figure class="two sweeps" markdown="span">
![943 MHz 20 MS/s downlink sweep screenshot](images/943_part3_bondG.png)
![959 MHz 20 MS/s downlink sweep screenshot](images/959_part3_bondG.png)
<figcaption><b>Figure 3.</b> Live GSM900 downlink sweep at 943 MHz (left) and 959 MHz (right). The 943 MHz waterfall shows two persistent wide blocks. The 959 MHz view overlaps part of the second block. The waterfall's displayed time scale is approximate at 20 MS/s.</figcaption>
</figure>

<figure class="keyfob-live" markdown="span">
![Live key-fob spectrum with signal held by Max Hold and absent from the live trace](images/3_b_1.png)
<figcaption><b>Figure 4.</b> Band B Max Hold preserves the key-fob peak near 433.94 MHz at roughly −81 dBFS while the live trace is near the floor. The saved screen is a frequency-sink view. The raw-data waterfall is Figure 6.</figcaption>
</figure>

**Downlink.** GSM900 uses a 200 kHz carrier raster and nominal 200 kHz channels. The persistent near-952.8 MHz signal is consistent with ARFCN 89 and has repeated frequency-correction tones. A weaker series of frequency-correction tones is consistent with ARFCN 86 at 952.2 MHz. Low power and intermittent activity characterize ARFCNs 85 and 87 in the focused capture, with possible traffic activity. The saved 958.99 MHz raw spectrum provides insufficient evidence for the original draft's claimed 959.804 MHz traffic carrier. [3GPP TS 45.005, §2](https://www.etsi.org/deliver/etsi_ts/145000_145099/145005/08.06.00_60/ts_145005v080600p.pdf)

**Uplink.** The 907.99 MHz file contains bursts on a 200 kHz raster around 907.4, 907.8 and 908.2 MHz. The last has a 99% midpoint of 908.2014 MHz. Adding the nominal 45 MHz duplex spacing gives 953.2014 MHz, consistent with ARFCN 91 (953.200 MHz nominal downlink). This identifies a frequency pair. A time-aligned call log would be needed to tie bursts to the test handset. The file encodes 30 dB requested gain. The prescribed ≥5 m separation and 0 dB initial gain are unverified.

**Q6. Continuous and transient behavior.** Band C showed the most persistent occupancy. Band B packets and the sampled C-2 carriers appeared intermittently. Max Hold retained the highest level per bin across the observed FFT frames, so a packet remained visible after the live spectrum returned to its baseline. Max Hold still depends on which frames reach the display.

<div class="page-break"></div>

## 4. Five measured signals

The offline recreation of Table 7 uses a linear, 50%-overlapped Hann Welch PSD and an offline Max Hold envelope from the same recording. The recorder supplied 3.846 s per file, shorter than the manual's ≥20 s live Max Hold dwell. The offline PSD averages burst-on frames for the key fob, #85, #87 and uplink #91, and all frames for #89. FFT lengths were 32,768, 2,048, 2,048, 8,192 and 1,024, giving 0.079, 1.270, 1.270, 0.317 and 2.539 kHz bins. Each is smaller than one twentieth of its measured x-dB width.

| Signal | fL / fU (MHz) | x-dB center (MHz) | Bx (kHz) | x (dB) | fs (MS/s) | Peak (dBFS) | Time behavior / raw file |
|---|---|---:|---:|---:|---:|---:|---|
| 1 · Key fob | 433.9310 / 433.9384 | 433.9347 | 7.35 | 20 | 2.6 | −28.4 | Repeated SRD packets, consistent with ASK/OOK · C |
| 2 · DL #85 | 951.9449 / 952.0451 | 951.9950 | 100.22 | 6 | 2.6 | −44.3 | Intermittent GSM-like, traffic candidate · E |
| 3 · DL #87 | 952.3479 / 952.4547 | 952.4013 | 106.79 | 6 | 2.6 | −32.1 | Intermittent GSM-like, traffic candidate · E |
| 4 · DL #89 | 952.6879 / 952.9121 | 952.8000 | 224.22 | 20 | 2.6 | −32.7 | Persistent GSM with FCCH, BCCH candidate · E |
| 5 · UL #91 | 908.1313 / 908.2792 | 908.2052 | 147.88 | 6 | 2.6 | −12.6 | Intermittent GSM uplink candidate · H |

**Raw files** · C `Team_01_lab01_435000000_2600000_30.0_20261108T142900.cf32`<br>
E `Team_01_lab01_951990000_2600000_30.0_20261108T144152.cf32`<br>
H `Team_01_lab01_907990000_2600000_30.0_20261108T145620.cf32`

Each x-dB width is fU − fL, with center (fL + fU)/2. We used x = 20 dB when the peak exceeded its local Max Hold floor by at least 26 dB and x = 6 dB otherwise. In row order, the measured separations were 50.9, 23.8, 21.8, 26.6 and 15.5 dB. Bin power was normalized to a unit-amplitude complex tone for dBFS. These FFT peaks depend on the window and detection interval. The live Band B trace was captured under different settings and timing, so it is listed as display evidence only.

<figure class="wide" markdown="span">
![Five raw-data Welch PSDs, corresponding Max Hold spectra, and shaded 99 percent occupied bandwidths](images/lab01_welch_psds.png)
<figcaption><b>Figure 5.</b> Welch PSD and Max Hold by channel. For the overlay, Max Hold bin power is divided by the window's equivalent noise bandwidth. The shaded region encloses 99% of the estimated in-channel signal power. This calculation uses sample counts and frequency labels from the raw files.</figcaption>
</figure>

For 99% occupied bandwidth, subtract the off-burst PSD or the local continuous-carrier floor in linear power. Clip negative residuals to zero and integrate within the chosen channel (90 kHz for the key fob, 200 kHz for GSM). The edges are at 0.5% and 99.5% cumulative power. Interpolating across the ±4 kHz RX DC region removes the narrow center artifact in #85. The key fob lies 25 kHz outside the nominal central 80% of the 435 MHz capture, with 230 kHz clearance to the FFT edge. Its frequency and timing are clear, and its level is sensitive to front-end response.

<div class="page-break"></div>

## 5. Burst timing and frequency-reference error

### Band B waterfall and probability of intercept (Q7)

<figure class="burst" markdown="span">
![Continuous raw sample waterfall with key fob packets and detail of packet timing](images/lab01_keyfob_timing.png)
<figcaption><b>Figure 6.</b> Sample-indexed waterfall from the entire 3.846 s Band B file. Adjacent rows are pooled for display; detection uses each original frame. The detail plot shows repeated in-band power and threshold crossings.</figcaption>
</figure>

Consecutive 4,096-sample frames at 2.6 MS/s give 1.575 ms time bins. The final partial frame is included in the waterfall. Summed power over 433.935 MHz ±25 kHz was compared with −60.6 dBFS, 13 dB above the first 0.3 s median. Keeping complete runs of at least 12 ms yields **102 packets**, starting at 0.356 s. The median duration is **26.78 ms** (5th–95th percentile 26.78–28.36 ms) and the median start-to-start interval is **34.66 ms** (33.08–34.66 ms). Durations and intervals have about one frame of edge quantization. The repetitive structure continues through the end of the capture. Multiple packets can arise from one press, so the packet count cannot recover the number of button presses.

The original draft estimates one live sighting for every three presses, with no event log or pre-lab prediction preserved. The flowgraph refreshes every 100 ms and uses 0.394 ms FFT frames at 2.6 MS/s. For a single randomly phased packet, a frame-overlap model gives POI ≈ (26.78 + 0.394)/100 = **27.2%**. The draft's rough 33% is about 6 percentage points higher. The model concerns one packet, while the observation concerns presses that may send trains. Repeated packets, transport continuity and display threshold affect the comparison. The live display has insufficient cadence to measure the 34.7 ms repetition directly.

### GSM carrier centers (Q2)

The initial 945 MHz raw file is dominated by broad energy, so the carrier-grid estimate uses the 951.99 MHz capture. GSM frequency-correction channel (FCCH) pulses provide a narrow tone at one quarter of the 270.833 ksymbol/s symbol rate, or +67.708 kHz above the assigned carrier. We detect narrow peaks, test the 51-frame GSM timing pattern, interpolate three FFT bins and subtract 67.708 kHz. The correction avoids using the PSD midpoint of a modulated or intermittently occupied channel as a precision frequency reference. [3GPP TS 45.004, §2](https://www.etsi.org/deliver/etsi_ts/145000_145099/145004/09.00.00_60/ts_145004v090000p.pdf)

| ARFCN | Grid (MHz) | Inferred label (MHz) | Label error (kHz) | Error (ppm) | Matched pulses / adjacent intervals at expected cadence |
|---:|---:|---:|---:|---:|---|
| 84 | 951.8000 | 951.80278 | +2.784 | +2.925 | 6 / 1, weak candidate |
| 86 | 952.2000 | 952.20273 | +2.729 | +2.866 | 63 / 51 |
| 89 | 952.8000 | 952.80273 | +2.728 | +2.863 | 82 / 81 |

For GSM900 downlink, *f*<sub>grid</sub> = 935 + 0.2 × ARFCN in MHz. The two strong cadence matches give a mean label error of **+2.86 ppm**. Their robust within-carrier spreads are 80 and 5 Hz. With a conservative half-bin allowance of ±1.27 kHz (±1.34 ppm), report **+2.86 ±1.4 ppm** for the label and approximately **−2.86 ±1.4 ppm** for the receiver oscillator (an assumed accurate BTS). This is an engineering uncertainty estimate. Offsets are about 2.73 kHz, well inside the nominal ±25 ppm, equivalent to ±23.6 kHz at 945 MHz. [Analog Devices Pluto specifications](https://www.analog.com/media/en/news-marketing/collateral/product-highlight/ADALM-PLUTO-Product-Highlight.pdf)

<div class="page-break"></div>

## 6. Prediction versus measurement

The supplied archive includes no standalone pre-lab prediction table. The predictions below use the manual's service descriptions and the commanded tone. Relative error is 100 × (measured − reference)/reference. The GSM reference in the width column is the nominal 200 kHz channel allocation. The manual lists about 250 kHz occupied, which uses different acquisition and integration assumptions. The 99% values here are explicitly channel-limited.

| Signal | Expected center / width benchmark | 99% center / width measured | Relative center / width deviation | Bx and B99 sensitivity |
|---|---|---|---|---|
| Key fob | 433.920 MHz / about 30 kHz, a representative SRD width | 433.93243 MHz / 26.81 kHz | +0.00286% / −10.6% | B20 = 7.35 kHz. B99 around 26–27 kHz across the varied windows. |
| DL #85 | 952.000 MHz / 200 kHz | 951.99733 MHz / 176.11 kHz | −0.00028% / −11.9% | B6 = 100.22 kHz. B99 167–184 kHz. |
| DL #87 | 952.400 MHz / 200 kHz | 952.39881 MHz / 184.47 kHz | −0.00013% / −7.8% | B6 = 106.79 kHz. B99 171–195 kHz. |
| DL #89 | 952.800 MHz / 200 kHz | 952.79916 MHz / 187.39 kHz | −0.00009% / −6.3% | B20 = 224.22 kHz. B99 168–200 kHz. |
| UL #91 | 908.200 MHz / 200 kHz | 908.20142 MHz / 191.96 kHz | +0.00016% / −4.0% | B6 = 147.88 kHz. B99 175–207 kHz. |
| Positive loopback | 434.250 MHz | ≈434.250 MHz by display | Within 0.00059%, one bin | Raw sub-bin estimate pending. |

The B99 ranges vary only the integration width by ±10%. The resulting 10–32 kHz GSM changes quantify sensitivity to spectral tails and adjacent energy. For gated signals the mask also matters. For example #85 used 5.9% of frames, #87 14.2% and #91 4.6%. For #89 the whole recording was used. Noise subtraction and thresholds define the measurement, while the nominal allocation is a channel plan. The two confirmed BTS references imply about +1.24 kHz receiver label bias at 433.92 MHz. About 11.2 kHz of the key-fob B99 midpoint offset remains after this correction, which may include transmitter offset and its asymmetric spectrum. The transmitter tolerance is unknown.

### Wide signals and technology comparison (Q8)

The 943 MHz survey shows persistent, roughly flat blocks with display edges around **942.0–946.6 MHz** and **947.0–951.6 MHz**, each about **4.6 MHz** wide by the screenshot axis. The 959 MHz view also shows the upper edge of the second block. These visual estimates have about ±0.2 MHz width uncertainty from choosing boundaries in the color transitions. The 2.6 MS/s recordings at 943.49, 945.00 and 951.99 MHz sample different portions, and the receiver response shapes their edges. The full blocks lack a common raw span for Bx or B99. A width of 4.6 MHz differs by about +2% from the 4.5 MHz LTE resource span and −2% from the 4.68 MHz UMTS theoretical filter support, smaller than the visual uncertainty.

For systematic identification, acquire both shoulders in the reliable span at the same gain. Average power linearly and compare the roll-off on both sides, then inspect multiple waterfall rows at light and heavy load. A 5 MHz LTE carrier has 25 resource blocks, or 300 × 15 kHz = 4.5 MHz scheduled subcarrier span, with relatively steep edges and variable resource use. UMTS FDD uses 3.84 Mcps and root-raised-cosine shaping with α = 0.22, giving rounded shoulders and theoretical support of about 4.68 MHz. Its continuously transmitted downlink and traffic-related power changes also appear in the waterfall. Width and persistence alone permit either service. The sharper block shoulders suggest LTE as a working hypothesis for both observed blocks. A matched, full-width recording is needed to compare slopes reliably. [3GPP TS 36.104](https://www.etsi.org/deliver/etsi_ts/136100_136199/136104/17.12.00_60/ts_136104v171200p.pdf) · [3GPP TS 25.104](https://www.etsi.org/deliver/etsi_ts/125100_125199/125104/19.00.00_60/ts_125104v190000p.pdf)

The expected key fob, narrow GSM downlink and bursty uplink were present. The wide candidates were also present on the downlink display. A narrow 959.804 MHz traffic carrier could not be established from the upper-band recording. The beyond-band capture is useful as a quiet reference. Optional FM was outside the documented default tuning range.

<div class="page-break"></div>

## 7. Verification and follow-up

<figure class="wide" markdown="span">
![Raw I/Q survey PSDs at 914, 943.49, 958.99 and 967.99 MHz](images/lab01_raw_survey.png)
<figcaption><b>Figure 7.</b> Raw survey PSDs with the central 80% shaded. The 20 MS/s uplink recording supports frequency-domain survey measurements. Timing analysis uses 2.6 MS/s recordings. The wide downlink detail fills much of its recording, while the 967.99 MHz capture provides a quiet-span check.</figcaption>
</figure>

| Item | Finding and follow-up |
|---|---|
| LO-shift readout | The +100 kHz cursor annotation led to an incorrect draft peak label. Read the plotted line against the RF ticks, and save a matching raw file to resolve the moving spurs. |
| Missing 959.8 MHz traffic peak | Raw capture G shows a weak upper downlink and narrow features around and above 960 MHz. Verify the intended LO and timing before assigning a traffic channel. |
| Edge noise and bandwidth | The quiet file shows a 7.3 dB edge rise. Crop to the central 80% for sweeps. Save actual analog bandwidth readback because the installed RX template does not write the GRC value. |
| IIO discovery or busy message | The original draft lists these symptoms with no saved console log. The manual's recovery is to check the LAN URI and close concurrent Pluto streaming applications. |

### What we would do differently

1. Save device identification, the five IIO attribute readbacks and paired 945/947 MHz screenshots before sweeping. Log the working-gain progression and the roles of both team members.
2. Save the +100 kHz-shift loopback I/Q and exact −100 kHz screen before reconnecting the antenna. Check sample counts and tone frequency on the bench while there is time to repeat the shot.
3. Use separate rate settings for the wide captures and burst timing. Keep both wide-block edges inside a single reliable 20 MS/s span and record two narrow captures at different LO settings to test artifacts.
4. Save 20 s Max Hold traces, the 435 MHz 20 MS/s view, the 898 MHz uplink step and time-stamped press/call counts. Log the uplink distance and initial gain when dialing.

The accompanying [README](README.md) includes the commands to reproduce the offline analyses and read the device. Both flowgraphs compile under GNU Radio 3.10.12. The recorder's checks cover the exact sample cap, rearming, metadata changes, stop and a generated +100 kHz tone. The checks used a GNU Radio signal source without a connected Pluto. The archive includes the Markdown report, flowgraphs, generated Python, recorder code, eight raw files and reconstructed [logbook](log.md).

**AI disclosure.** OpenAI Codex helped revise the report, debug the recorder, implement the offline calculations and describe provisional interpretations. Figures and calculations are reproducible from Team 01's recordings. Course regulations §5-7 reserve interpretation and conclusions for the team. The authors should independently check the generated analysis and write their own interpretations before submission.
