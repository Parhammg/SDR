# Lab 01 logbook — Team 01

SeyedParham Moghaddasi and Amirali Rajai. Reconstructed after the session from the archived files, display screenshots and original draft. Times are the recorder's filename timestamps. The individual hardware, flowgraph and logging roles, and the equipment handover, are unrecorded in the supplied material.

**Setup recorded in the flowgraphs** · ADALM-Pluto at `ip:192.168.1.10`. The antenna belongs on RX1 for the monitor. The loopback uses a cable between TX1 and RX1. The unit's model readback, serial, firmware, RX LO range and actual IIO attribute outputs are missing from the archive. The 943/959 MHz 20 MS/s screenshots both show a 30 dB requested gain.

| ID | Recorder timestamp | RX label (MHz) | Rate (MS/s) | Gain (dB) | File size (bytes) | Observation |
|---|---|---:|---:|---:|---:|---|
| A | Nov 1, 15:25:56 | 945.000 | 2.6 | 20 | 67,633,152 | Initial downlink view. Actual sample duration 3.2516 s. |
| B | Nov 8, 14:22:02 | 914.000 | 20 | 30 | 80,000,000 | Upper uplink survey. Several occupied channels below 912 MHz. Sample duration 0.500 s. |
| C | Nov 8, 14:29:00 | 435.000 | 2.6 | 30 | 80,000,000 | 433.935 MHz key-fob packets. Raw tune differs from the live settings recorded in the draft. |
| D | Nov 8, 14:39:39 | 943.490 | 2.6 | 30 | 80,000,000 | Interior of a persistent wide downlink block. |
| E | Nov 8, 14:41:52 | 951.990 | 2.6 | 30 | 80,000,000 | Persistent #89 and weaker control-carrier candidates. Bursty #85 and #87. |
| F | Nov 8, 14:47:16 | 967.990 | 2.6 | 30 | 80,000,000 | Above the GSM900 downlink. Mostly quiet and suitable for the noise-floor profile. |
| G | Nov 8, 14:48:08 | 958.990 | 2.6 | 30 | 80,000,000 | Weak upper downlink. The draft's 959.804 MHz traffic claim lacks a clear matching feature. |
| H | Nov 8, 14:56:20 | 907.990 | 2.6 | 30 | 80,000,000 | Bursts around 907.4, 907.8 and 908.2 MHz. Phone distance and gain before dialing are unrecorded. |

The seven full files each contain 10,000,000 samples. All full filenames are in [the generated file inventory](images/lab01_results.json). For the five signal measurements, C is the key fob, E is the three downlink channels and H is the uplink. Figures in the report link these IDs to the corresponding raw file names.

| Part | Display evidence | Observation and follow-up |
|---|---|---|
| 1 | `2.6.jpg.jpg`, `20.jpg.jpg`, `gain_kari.jpg.jpg` | 945 MHz views and a time trace. No saved 947 MHz retune view or IIO readback. |
| 2 | `fc+ftx.png`, `-250.png`, `0.png` | The tone moves across center with the change in sign. At zero LO shift the +250 kHz line is near 434.250 MHz. |
| 2 | `100k.png`, `200k.png`, `-200k.png` | Main line stays fixed. Strong moving spurs need a repeat; the negative saved shift was −200 kHz. The required +100 kHz raw loopback file and optional DC-correction comparison are missing. |
| 3B | `3_b_1.png` | This is a frequency-sink Max Hold trace. A peak survives between bursts. No 20 MS/s Band B screenshot is present. |
| 3C | `943_part3_bondG.png`, `959_part3_bondG.png` | Both requested downlink centers at 20 MS/s. The saved Max Hold checkboxes are clear. The wide blocks appear in the waterfall; matching full-span raw captures were not saved. |
| 3C-2 | Raw B, H | Upper uplink step and a tuned burst recording. No 898 MHz step, live waterfall, or time-aligned handset log is available. |

The original draft mentioned IIO busy and discovery messages without a console capture. If reproduced, check the LAN URI and close other streaming applications before restarting. Save the console output to establish which fix worked.
