# :material-radio-tower: Software Defined Radio Laboratory Portal

Welcome to the official documentation portal and report repository for **Team-01** in the Software Defined Radio Laboratory course at the Department of Electrical Engineering.

!!! info "Lab Portal Overview"
    This portal serves as a **PDF-only download hub** for **ADALM-Pluto SDR** experiments. All standalone Markdown report and logbook pages have been removed so anyone can directly view or download the PDF files for each part.

## :material-folder-open: Lab PDF Downloads

<div class="grid cards" markdown>

-   :material-waveform:{ .lg .middle } **Lab 01: RF Spectrum Monitoring**

    ---

    Wideband spectrum scanning, loopback I/Q analysis, and cellular band identification.

    <span class="status-live">PDF Available</span>

    [:material-file-pdf-box: Download Lab 01 Report (PDF)](Lab1/lab01_report.pdf){ .md-button .md-button--primary }

-   :material-chart-bell-curve-cumulative:{ .lg .middle } **Lab 02: Noise Figure & Nonlinearity**

    ---

    Y-Factor noise figure, $P_{1\text{dB}}$ compression, $\text{IIP}_3$ two-tone testing, and antenna sweep.

    <span class="status-live">PDFs Available</span>

    [:material-file-pdf-box: Pre-Lab (PDF)](Lab2/lab02_prelab.pdf){ .md-button } · [:material-file-pdf-box: Report (PDF)](Lab2/lab02_report.pdf){ .md-button .md-button--primary }

-   :material-radio-fm:{ .lg .middle } **Lab 03: FM Radio, Stereo MPX & RDS**

    ---

    Coherent/non-coherent FM demodulation, Bessel carrier nulls, stereo MPX, and RDS decoding.

    <span class="status-pending">Part 1 & 2 PDFs Available</span>

    [:material-file-pdf-box: Part 1 Pre-Lab (PDF)](Lab3/PreLAB3.pdf){ .md-button }<br>
    [:material-file-pdf-box: Part 2 Pre-Lab (PDF)](Lab3/PreLab3_Session2.pdf){ .md-button .md-button--primary }

</div>

## :material-chip: Interactive System Architecture

```mermaid
graph LR
    subgraph PC["Host Environment (GNU Radio 3.10+)"]
        direction TB
        A[Python 3 Processing] <--> B[libiio / pyadi-iio Drivers]
    end

    subgraph SDR["ADALM-Pluto (Xilinx Zynq-7010)"]
        direction TB
        C[AD9363 Transceiver]
    end

    B <==>|Static IP 192.168.1.10<br/>LAN / USB| C
    C -->|TX: 325 MHz - 3.8 GHz| D((TX Ant))
    E((RX Ant)) -->|RX: 325 MHz - 3.8 GHz| C

    classDef hardware fill:#1e1e1e,stroke:#00e676,stroke-width:2px,color:#fff;
    class SDR hardware;