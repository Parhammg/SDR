# :material-radio-fm: Lab 03 — Pre-Lab Report (Session 2): WFM Mono, Stereo MPX & RDS

[:material-file-pdf-box: Download Pre-Lab Report — Session 2 (PDF)](PreLab3_Session2.pdf){ .md-button .md-button--primary target="_blank" }

!!! abstract "Experiment & Team Metadata"
    * **Course:** Software Defined Radio Laboratory — Electrical Engineering Department
    * **Experiment:** Lab 03 (Session 2 / Part B) — WFM Mono, Stereo Multiplex Decoding, and RDS Data Extraction
    * **Team Identifier:** Team-01 — Seyedparham Moghaddasi & Amirali Rajaee
    * **Instructor:** Dr. Seyed Mohammad Karbasi
    * **Teaching Assistants:** Ali Aghaei, Fatemeh Pourhassan, Ali Majlesi
    * **Target Hardware & Software:** ADALM-Pluto SDR (`192.168.1.10`), GNU Radio Companion 3.10+ (`gr-rds`), Python 3

## Assignment 6: One-Page Reading Summary — Baseband Signal Path to RDS Station Name

In wideband FM (WFM) broadcasting, the output of the FM discriminator (`Quadrature Demod`) operating at $f_s = 240\text{ kHz}$ is a composite multiplex (MPX) baseband waveform defined by ITU-R Recommendations BS.450 and BS.643 [3]. This composite spectrum contains four frequency-division multiplexed components:

1. **Mono Sum Audio ($L + R$):** $30\text{ Hz}$ to $15\text{ kHz}$ baseband audio for backward compatibility with mono receivers.
2. **Stereo Pilot Tone:** A continuous unmodulated sinusoid at $f_p = 19\text{ kHz}$ ($8\%$ to $10\%$ of peak frequency deviation) used to regenerate a coherent $38\text{ kHz}$ carrier.
3. **Stereo Difference Audio ($L - R$):** Double-sideband suppressed-carrier (DSB-SC) modulated onto $2f_p = 38\text{ kHz}$, spanning $23\text{ kHz}$ to $53\text{ kHz}$.
4. **Radio Data System (RDS):** A narrowband digital subcarrier centered at $3f_p = 57\text{ kHz}$ ($\pm 2.4\text{ kHz}$ bandwidth) carrying station metadata at $R_b = 57000 / 48 = 1187.5\text{ bits/s}$.

```mermaid
graph LR
    A["FM Discriminator<br/>(240 kHz Real MPX)"] --> B["Freq. Xlating FIR<br/>(-57 kHz, Decim 10)<br/>24 kHz Complex"]
    B --> C["Rational Resampler<br/>(Interp 19 / Decim 24)<br/>19 kHz Complex"]
    C --> D["AGC + RRC<br/>Matched Filter<br/>(19 kHz)"]
    D --> E["Symbol Sync<br/>(16 sps -> 1 sps)"]
    E --> F["Constellation Receiver<br/>(Costas Loop BPSK)"]
    F --> G["Differential<br/>Decoder"]
    G --> H["RDS Decoder<br/>(Manchester + CRC)"]
    H --> I["RDS Parser & Panel<br/>(PI Code & PS Name)"]

    classDef dsp fill:#1e1e1e,stroke:#00e676,stroke-width:1.5px,color:#fff;
    class A,B,C,D,E,F,G,H,I dsp;
```

### Stage-by-Stage RDS Processing Chain

At the transmitter, RDS bits are differentially encoded, mapped onto biphase (Manchester) symbols, and DSB-SC modulated onto the $57\text{ kHz}$ subcarrier, which appears to the receiver as a BPSK signal [2, 4]. Converting the $240\text{ kHz}$ real MPX stream into the 8-character Program Service (`PS`) station name requires eight sequential processing stages:

| Processing Stage | GNU Radio Block(s) | Input Stream | Output Stream | Functional Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **1. Frequency Shifting & Channel Filtering** | `Freq. Xlating FIR Filter` | Real MPX baseband at $240\text{ kHz}$ | Complex baseband RDS at $24\text{ kHz}$ ($\downarrow 10$) | Translates the $57\text{ kHz}$ subcarrier to DC ($0\text{ Hz}$), applies a $\approx \pm 2.4$–$3\text{ kHz}$ low-pass filter to reject $L-R$ audio and out-of-band noise, and decimates by $10$. |
| **2. Rational Resampling** | `Rational Resampler` | Complex RDS baseband at $24\text{ kHz}$ | Complex RDS baseband at $19\text{ kHz}$ ($\times 19/24$) | Establishes an exact integer oversampling ratio of $19000 / 1187.5 = 16\text{ samples/bit}$ ($8\text{ samples}$ per Manchester half-symbol) for clean symbol timing recovery. |
| **3. Gain Stabilization & Pulse Shaping** | `AGC` + `Root Raised Cosine Filter` | Complex baseband at $19\text{ kHz}$ | Normalized, matched-filtered stream at $19\text{ kHz}$ | Keeps signal amplitude constant for loop stability and applies an RRC matched filter ($\alpha \approx 1.0$) to maximize SNR and minimize inter-symbol interference (ISI). |
| **4. Symbol Clock Recovery** | `Symbol Sync` | Oversampled stream ($19\text{ kHz}$, $16\text{ sps}$) | Time-aligned complex symbols at symbol rate | Tracks transmitter-receiver clock offset and samples each pulse at its optimal peak eye opening. |
| **5. Carrier Phase Recovery & Slicing** | `Constellation Receiver` (Costas Loop) | Synchronized complex BPSK symbols | Phase-locked hard bits ($0$ or $1$) | Removes residual frequency/phase offset on the downconverted $57\text{ kHz}$ carrier, aligns the BPSK constellation along the real axis, and slices symbols into bits. |
| **6. Differential Decoding** | `Differential Decoder` | Hard BPSK bit stream | Polarity-invariant bit stream | Resolves the $180^\circ$ phase ambiguity of the Costas loop by decoding bit transitions rather than absolute polarity, preventing full-frame bit inversion. |
| **7. Framing, Manchester & Error Check** | `RDS Decoder` (`gr-rds`) | Differentially decoded bits | Validated $104$-bit RDS groups ($4 \times 26$-bit blocks) | Performs Manchester decoding, synchronizes to $26$-bit blocks and $104$-bit groups using $10$-bit offset words, and runs CRC syndrome error detection/correction. |
| **8. Metadata Parsing & UI Display** | `RDS Parser` & `RDS Panel` | Validated RDS groups | Station Name (`PS`), `PI` code, RadioText | Extracts the Program Identification (`PI`) code from Block 1 and assembles the 8-character Program Service (`PS`) name sent two characters per Type 0 group. |

## Assignment 7: Theoretical Questions (Analytical Solutions)

### 1. Spectral Lines of the MPX Baseband Signal

Excluding the RDS subcarrier, the composite stereo baseband signal is given by:

$$
m(t) = 0.9 \left[ \frac{L(t) + R(t)}{2} + \frac{L(t) - R(t)}{2} \sin(2\omega_p t) \right] + 0.1 \sin(\omega_p t), \quad f_p = 19\text{ kHz}
$$

Substituting $L(t) = \cos(2\pi \cdot 1000 t)$ and $R(t) = 0$ yields $\frac{L+R}{2} = \frac{L-R}{2} = 0.5 \cos(2\pi \cdot 1000 t)$. Applying the trigonometric identity $\sin(A)\cos(B) = \frac{1}{2}[\sin(A+B) + \sin(A-B)]$ gives:

$$
\begin{aligned}
m(t) &= 0.45 \cos(2\pi \cdot 1000 t) + 0.10 \sin(2\pi \cdot 19000 t) + 0.45 \cos(2\pi \cdot 1000 t)\sin(2\pi \cdot 38000 t) \\
&= 0.45 \cos(2\pi \cdot 1000 t) + 0.10 \sin(2\pi \cdot 19000 t) + 0.225 \sin(2\pi \cdot 37000 t) + 0.225 \sin(2\pi \cdot 39000 t)
\end{aligned}
$$

Because the $38\text{ kHz}$ stereo subcarrier is suppressed (DSB-SC), there is **no spectral line at $38\text{ kHz}$**. All non-zero spectral lines are summarized below:

| Baseband Component | Frequency ($\text{kHz}$) | Single-Sided Peak Amplitude | Two-Sided Magnitude $|M(f)|$ at $\pm f$ |
| :--- | :---: | :---: | :---: |
| Mono sum signal ($L + R$) | $1\text{ kHz}$ | $0.450$ | $0.2250$ |
| Stereo pilot tone | $19\text{ kHz}$ | $0.100$ | $0.0500$ |
| Lower sideband of ($L - R$) | $37\text{ kHz}$ | $0.225$ | $0.1125$ |
| Upper sideband of ($L - R$) | $39\text{ kHz}$ | $0.225$ | $0.1125$ |

### 2. Phase Error of the Reconstructed $38\text{ kHz}$ Carrier

Omitting the common $0.9$ scaling factor, the incoming difference term is $\frac{L - R}{2}\sin(2\omega_p t)$. Multiplying by a locally reconstructed $38\text{ kHz}$ carrier with phase error $\phi$, namely $2\sin(2\omega_p t + \phi)$, produces:

$$
v(t) = (L - R)\sin(2\omega_p t)\sin(2\omega_p t + \phi) = \frac{L - R}{2}\left[\cos(\phi) - \cos(4\omega_p t + \phi)\right]
$$

After a $15\text{ kHz}$ low-pass filter removes the $76\text{ kHz}$ ($4\omega_p$) double-frequency component and equal branch scaling is restored, the sum and difference signals entering the stereo matrix are $S = L + R$ and $D = (L - R)\cos(\phi)$:

$$
\begin{aligned}
L_{\text{out}} &= \frac{S + D}{2} = \left(\frac{1 + \cos\phi}{2}\right)L + \left(\frac{1 - \cos\phi}{2}\right)R \\
R_{\text{out}} &= \frac{S - D}{2} = \left(\frac{1 - \cos\phi}{2}\right)L + \left(\frac{1 + \cos\phi}{2}\right)R
\end{aligned}
$$

For a single-channel input ($R = 0$), the desired signal in the left channel is $\frac{1+\cos\phi}{2}L$ while the crosstalk leakage into the right channel is $\frac{1-\cos\phi}{2}L$. Hence, the stereo separation in decibels is:

$$
\text{Stereo Separation (dB)} = 20\log_{10}\left(\frac{1 + \cos\phi}{1 - \cos\phi}\right)
$$

| $38\text{ kHz}$ Carrier Phase Error ($\phi$) | $\cos(\phi)$ | Ratio $\frac{1+\cos\phi}{1-\cos\phi}$ | Stereo Separation ($\text{dB}$) |
| :---: | :---: | :---: | :---: |
| $5^\circ$ | $0.99619$ | $524.58$ | $54.40\text{ dB}$ |
| $10^\circ$ | $0.98481$ | $130.65$ | $42.32\text{ dB}$ |
| $20^\circ$ | $0.93969$ | $32.16$ | $30.15\text{ dB}$ |

!!! note "Effect of Frequency Doubling on Pilot Phase Error"
    If the recovered $19\text{ kHz}$ pilot tone has a phase error $\phi$, i.e., $\sin(\omega_p t + \phi)$, squaring its complex phasor $e^{j(\omega_p t + \phi)} \to e^{j(2\omega_p t + 2\phi)}$ doubles the instantaneous angle. Therefore, a phase error $\phi$ at $19\text{ kHz}$ becomes $2\phi$ at $38\text{ kHz}$ (e.g., a $5^\circ$ pilot error produces a $10^\circ$ subcarrier error, dropping separation from $54.40\text{ dB}$ to $42.32\text{ dB}$).

### 3. De-Emphasis Filter Analysis

The first-order de-emphasis filter has transfer function $H_{\text{de}}(f) = \frac{1}{1 + j(f/f_1)}$ with $-3\text{ dB}$ corner frequency $f_1 = \frac{1}{2\pi\tau}$ and magnitude attenuation $A(f) = 10\log_{10}\left[1 + (2\pi f\tau)^2\right]\text{ dB}$:

* **For $\tau = 50\,\mu\text{s}$ (Iran, Europe, Asia):**

$$
f_1 = \frac{1}{2\pi \times 50 \times 10^{-6}} = \mathbf{3183.1\text{ Hz}}
$$

$$
A(10\text{ kHz}) = 10\log_{10}\left[1 + \left(2\pi \times 10^4 \times 50 \times 10^{-6}\right)^2\right] = 10\log_{10}(1 + \pi^2) = \mathbf{10.36\text{ dB}}
$$

* **For $\tau = 75\,\mu\text{s}$ (Americas, South Korea):**

$$
f_1 = \frac{1}{2\pi \times 75 \times 10^{-6}} = \mathbf{2122.1\text{ Hz}}
$$

$$
A(10\text{ kHz}) = 10\log_{10}\left[1 + \left(2\pi \times 10^4 \times 75 \times 10^{-6}\right)^2\right] = 10\log_{10}(1 + 2.25\pi^2) = \mathbf{13.66\text{ dB}}
$$

* **Effect of Mismatch ($50\,\mu\text{s}$ transmitter, $75\,\mu\text{s}$ receiver):** The receiver starts attenuating high audio frequencies earlier ($2.12\text{ kHz}$ instead of $3.18\text{ kHz}$) than the transmitter boosted them. The net audio response suffers an extra high-frequency roll-off of $13.66 - 10.36 = \mathbf{3.30\text{ dB}}$ at $10\text{ kHz}$ (reaching $3.52\text{ dB}$ at $15\text{ kHz}$), making the audio sound **muffled, dull, and lacking treble clarity**.

### 4. RDS Frame Structure and Differential Encoding

Per ITU-R BS.643 [3], RDS transmits at $R_b = 57000 / 48 = 1187.5\text{ bits/s}$ in $104$-bit groups (each consisting of four $26$-bit blocks: $16$ data bits + $10$ checkword/offset bits):

* **Duration of one RDS group:**

$$
T_{\text{group}} = \frac{104\text{ bits}}{1187.5\text{ bits/s}} = \mathbf{87.58\text{ ms}} \quad (\text{Group rate} = 11.42\text{ groups/s})
$$

* **Minimum time to receive the full station name (`PS`):** The 8-character `PS` name is transmitted 2 characters per Type 0 group, requiring at least $4$ Type 0 groups. If transmitted consecutively back-to-back, the minimum reception time is:

$$
T_{\text{PS,min}} = 4 \times 87.58\text{ ms} = \mathbf{350.3\text{ ms}} \approx \mathbf{0.35\text{ s}}
$$

* **Why differential encoding is used:** Coherent BPSK carrier recovery loops (such as a Costas loop) have a $180^\circ$ phase ambiguity—they lock equally well at $0^\circ$ or $180^\circ$, inverting every demodulated bit ($0 \leftrightarrow 1$). Differential encoding encodes information in transitions between consecutive bits rather than absolute bit polarity, guaranteeing error-free bit recovery even if the carrier locks $180^\circ$ out of phase.

### 5. Baseband Noise Spectrum and Service Degradation Order

Above threshold, the FM discriminator output noise power spectral density (PSD) increases parabolically with baseband frequency: $S_n(f) \propto f^2$ [1]. Comparing the noise PSD at the $57\text{ kHz}$ RDS subcarrier against $1\text{ kHz}$ in the audio band gives:

$$
\Delta S_n\text{ (dB)} = 10\log_{10}\left(\frac{57^2}{1^2}\right) = 20\log_{10}(57) = \mathbf{+35.12\text{ dB}}
$$

Because noise power rises sharply with frequency while transmitter deviation allocation decreases for higher subcarriers:

1. **RDS disappears first:** Located highest in frequency at $57\text{ kHz}$ ($+35.12\text{ dB}$ higher noise PSD than $1\text{ kHz}$) with very small peak deviation ($\pm 2$ to $\pm 4\text{ kHz}$), its SNR falls below the digital BER threshold first.
2. **Stereo disappears second:** The $L-R$ subcarrier spans $23$–$53\text{ kHz}$ (centered at $38\text{ kHz}$, where noise PSD is $+31.60\text{ dB}$ above $1\text{ kHz}$) over a $30\text{ kHz}$ double-sideband bandwidth, becoming excessively noisy next (and causing stereo decoders to blend to mono).
3. **Mono survives the longest:** The $L+R$ sum channel ($0$–$15\text{ kHz}$) occupies the lowest-noise region of the parabolic spectrum and carries the largest modulation deviation.

## Assignment 8: Design Calculations — Stereo and RDS Decoder (Table 5)

All filter tap counts are estimated for a Hamming-window FIR design using $N \approx \frac{3.3 f_s}{\Delta f_{\text{tr}}}$ at an FM discriminator output sample rate of $f_s = 240\text{ kHz}$ [5].

| Design Quantity | Calculated Value | Numerical Justification |
| :--- | :--- | :--- |
| `Max Phase/sample` & `Min Phase/sample` for $19\text{ kHz}$ pilot PLL at $f_s = 240\text{ kHz}$ | Nominal: $0.4974\text{ rad/sample}$<br>Min: $0.4843\text{ rad/sample}$<br>Max: $0.5105\text{ rad/sample}$ | Nominal discrete frequency $\omega_0 = \frac{2\pi(19\text{ kHz})}{240\text{ kHz}} = 0.49742\text{ rad/sample}$. Choosing a $\pm 500\text{ Hz}$ lock range ($18.5$–$19.5\text{ kHz}$) accommodates ADALM-Pluto $\pm 25\text{ ppm}$ TCXO drift while staying safely inside the $15$–$23\text{ kHz}$ guard band:<br>$\omega_{\min} = \frac{2\pi(18.5)}{240} = 0.48433$, $\omega_{\max} = \frac{2\pi(19.5)}{240} = 0.51051\text{ rad/sample}$. |
| Pilot FIR filter delay for $N$ taps and required `Delay` block value | General: $\frac{N - 1}{2}\text{ samples}$<br>Example ($N = 793$): $396\text{ samples}$ ($1.65\text{ ms}$) | A symmetric linear-phase FIR filter of odd length $N$ introduces a constant group delay of $D = (N-1)/2\text{ samples}$. For a narrowband $19\text{ kHz}$ pilot BPF with $\Delta f_{\text{tr}} = 1\text{ kHz}$ at $240\text{ kHz}$, $N \approx 3.3 \times 240 / 1 = 792 \to$ odd $N = 793$, requiring `Delay` $= (793-1)/2 = 396\text{ samples}$ in the $L-R$ path for phase alignment. |
| Cutoff frequency & transition width of $L+R$ and $L-R$ filters | **$L+R$ LPF:** $f_c = 15\text{ kHz}$, $\Delta f_{\text{tr}} = 2\text{ kHz}$ ($N \approx 397$)<br>**$L-R$ BPF:** $23$–$53\text{ kHz}$, $\Delta f_{\text{tr}} = 2\text{ kHz}$<br>**$L-R$ post-mix LPF:** $f_c = 15\text{ kHz}$, $\Delta f_{\text{tr}} = 2\text{ kHz}$ | Audio occupies $30\text{ Hz}$–$15\text{ kHz}$. Setting $f_c = 15\text{ kHz}$ with $\Delta f_{\text{tr}} = 2\text{ kHz}$ reaches stopband by $17\text{ kHz}$ (rejecting the $19\text{ kHz}$ pilot and preventing aliasing below the $24\text{ kHz}$ Nyquist limit of the $48\text{ kHz}$ output). Using identical $15\text{ kHz}$ LPFs on $L+R$ and post-demodulated $L-R$ matches their group delays. |
| Sample rates in the RDS branch & samples per bit | $240\text{ kHz} \to 24\text{ kHz} \to 19\text{ kHz}$<br>$16\text{ samples/bit}$ ($8\text{ samples/half-symbol}$) | Discriminator runs at $240\text{ kHz}$. `Freq. Xlating FIR Filter` shifts by $-57\text{ kHz}$ and decimates by $10 \to 24\text{ kHz}$. `Rational Resampler` ($\text{Interp}=19, \text{Decim}=24$) gives $24 \times \frac{19}{24} = 19\text{ kHz}$. At $R_b = 1187.5\text{ bps}$, $\text{sps} = \frac{19000}{1187.5} = 16\text{ samples/bit}$. |

## Assignment 9: Pre-Lab Prediction Table — Session 2 (Table 6)

!!! tip "Regional De-Emphasis Standard"
    Predictions below use the local broadcast standard $\tau = 50\,\mu\text{s}$ (Iran, Europe, Asia). The **Measured (In-Lab)** column is intentionally left blank for live recording during the laboratory session.

| # | Quantity | Predicted Value | Measured (In-Lab) |
| :-: | :--- | :--- | :---: |
| **1** | Pilot frequency, $L - R$ center, and RDS center in baseband spectrum ($\text{kHz}$) | $19\text{ kHz},\; 38\text{ kHz},\; 57\text{ kHz}$ | |
| **2** | Pilot level relative to maximum deviation ($\text{dB}$) | $-20.0\text{ dB}$ (range $-21.9$ to $-20.0\text{ dB}$ for $8\%$–$10\%$ of $\Delta f$) | |
| **3** | De-emphasis attenuation at $10\text{ kHz}$ for local time constant ($\text{dB}$) | $10.36\text{ dB}$ (for $\tau = 50\,\mu\text{s}$; $13.66\text{ dB}$ if $75\,\mu\text{s}$) | |
| **4** | RDS group rate ($\text{groups/s}$) and minimum time to receive full station name ($\text{s}$) | $11.42\text{ groups/s}$; $\ge 0.35\text{ s}$ ($4$ consecutive Type 0 groups) | |
| **5** | Baseband noise density difference between $57\text{ kHz}$ and $1\text{ kHz}$ ($\text{dB}$) | $+35.12\text{ dB}$ | |
| **6** | Order of disappearance of Mono, Stereo, and RDS as signal level drops | **RDS first** $\to$ **Stereo second** $\to$ **Mono last** | |

## Assignment 10: Risk Assessment — Three Potential Mistakes & Prevention

!!! warning "1. Uncompensated Pilot FIR Group Delay & Carrier Phase Mismatch"
    * **Failure Mode:** The narrowband $19\text{ kHz}$ pilot bandpass filter requires hundreds of taps ($N \approx 793$), introducing a substantial sample delay. Omitting the compensating `Delay` block of $(N-1)/2$ samples in the $L-R$ path (or using an even tap length) introduces a phase shift that doubles to $2\phi$ at $38\text{ kHz}$, collapsing stereo separation or nulling out the $L-R$ signal.
    * **Prevention:** Check the exact tap length $N$ reported by GNU Radio, ensure $N$ is odd, set the `Delay` block to $(N-1)/2\text{ samples}$, and verify left/right channel separation via headphones and time/spectrum sinks.

!!! warning "2. Incorrect De-Emphasis Constant or Broken RDS Resampling Ratio"
    * **Failure Mode:** Leaving GNU Radio's default `FM Deemphasis` time constant at $75\,\mu\text{s}$ in a $50\,\mu\text{s}$ broadcast region over-attenuates treble frequencies; similarly, omitting or misconfiguring the $19/24$ `Rational Resampler` after decimation to $24\text{ kHz}$ breaks the exact $16\text{ samples/bit}$ ratio required by `Symbol Sync` and prevents RDS lock.
    * **Prevention:** Explicitly set `tau = 50e-6` in both left and right `FM Deemphasis` blocks and audit every sample rate node ($2.4\text{ MS/s} \to 240\text{ kHz} \to 48\text{ kHz}$ for audio; $240\text{ kHz} \to 24\text{ kHz} \to 19\text{ kHz}$ for RDS) before running the flowgraph.

!!! warning "3. SDR ADC Clipping, Weak Station Selection, or Missing `gr-rds` Module"
    * **Failure Mode:** Excessive RX gain saturates the AD9363 ADC and generates intermodulation spurs that bury the low-deviation $57\text{ kHz}$ RDS subcarrier; conversely, tuning to a weak station or discovering in-lab that `gr-rds` is missing prevents RDS decoding altogether.
    * **Prevention:** Confirm before the session that `RDS Decoder` appears in GNU Radio Companion (`Ctrl+F`), select a strong local FM broadcast station from Lab 01 with clearly visible $19\text{ kHz}$ and $57\text{ kHz}$ peaks in the baseband FFT, and adjust RX gain to maximize CNR without exceeding $0\text{ dBFS}$.

## Pre-Session Readiness Checklist

- [x] Pre-Lab Report (Session 2: Assignments 6–10) completed and verified.
- [ ] `gr-rds` out-of-tree module verified in GNU Radio Companion (`Ctrl+F` $\to$ `RDS Decoder`).
- [ ] Strong local FM station frequency (from Lab 01) and regional de-emphasis constant ($\tau = 50\,\mu\text{s}$) confirmed.
- [ ] Stereo headphones ready for auditory verification of $L/R$ channel separation.

## References

1. J. G. Proakis and M. Salehi, *Communication Systems Engineering*, 2nd ed. Upper Saddle River, NJ: Prentice Hall, 2002.
2. M. Lichtman, *PySDR: A Guide to SDR and DSP using Python*. [Online]. Available: <https://pysdr.org>
3. ITU-R, Recommendation BS.450, *"Transmission standards for FM sound broadcasting at VHF"*; and Recommendation BS.643, *"Radio data system for automatic tuning and other applications in FM radio receivers for use with pilot-tone system."*
4. B. Bloessl, *gr-rds: FM RDS/TMC transceiver for GNU Radio*. [Online]. Available: <https://github.com/bastibl/gr-rds>
5. GNU Radio Project, *GNU Radio Wiki: Block Documentation*. [Online]. Available: <https://wiki.gnuradio.org>