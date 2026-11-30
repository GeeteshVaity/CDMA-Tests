// All 90 quiz questions from the Week 0 - Week 8 quiz PDF.
// `answer` is the zero-based index of the correct option in the original order.
// Text supports ^{...} and _{...} markup, rendered as superscript/subscript.

const q = (id, week, topic, question, options, answer, explanation) => ({
  id,
  week,
  topic,
  question,
  options,
  answer,
  explanation,
  source: "exam",
});

export const QUESTIONS = [
  // ---------------------------------------------------------------- Week 0
  q(
    "w0q1",
    0,
    "systems",
    "Orthogonal Frequency Division Multiplexing (OFDM) technology is used in which of the following system(s)?",
    ["LTE", "All of these", "5G-NR", "802.11ax"],
    1,
    "OFDM is the air interface of LTE, 5G-NR and 802.11ax Wi-Fi, so all of them use it."
  ),
  q(
    "w0q2",
    0,
    "systems",
    "The bandwidth of the 2G GSM signal is",
    ["200 Hz", "200 kHz", "20 kHz", "2 MHz"],
    1,
    "A GSM channel is 200 kHz wide."
  ),
  q(
    "w0q3",
    0,
    "systems",
    "The waveform employed in an HSDPA system is",
    [
      "Time Division Multiple Access (TDMA)",
      "Frequency Division Multiple Access (FDMA)",
      "Code Division Multiple Access (CDMA)",
      "Orthogonal Frequency Division Multiple Access (OFDMA)",
    ],
    2,
    "HSDPA is a 3.5G extension of WCDMA, so it still uses CDMA."
  ),
  q(
    "w0q4",
    0,
    "random",
    "The probability density function of the Gaussian random variable X with zero mean and variance σ² = 1 is given as",
    [
      "(2/√π) e^{−2x²},  −∞ < x < ∞",
      "(1/2π) e^{−2x²},  −∞ < x < ∞",
      "(1/√π) e^{−x²},  −∞ < x < ∞",
      "(1/√(2π)) e^{−x²/2},  −∞ < x < ∞",
    ],
    3,
    "A standard normal variable has density (1/√(2π)) e^{−x²/2}."
  ),
  q(
    "w0q5",
    0,
    "random",
    "When a Gaussian random process is input to an LTI system, the output random process is",
    ["Gaussian", "Exponential", "White", "Laplacian"],
    0,
    "A linear time-invariant operation on a Gaussian process keeps the output Gaussian."
  ),
  q(
    "w0q6",
    0,
    "systems",
    "MIMO technology is used in wireless systems to achieve",
    ["Improved encryption", "Lower device size", "Power control", "Higher data rates"],
    3,
    "Multiple antennas create parallel spatial streams, which raises the data rate."
  ),
  q(
    "w0q7",
    0,
    "systems",
    "The peak downlink (DL) data rate of a 4G LTE system is approximately of the order",
    ["100 Mbps", "10 Gbps", "1 Mbps", "100 Kbps"],
    0,
    "LTE offers roughly 100 Mbps peak downlink; 10 Gbps belongs to 5G territory."
  ),
  q(
    "w0q8",
    0,
    "random",
    "Consider a random variable X. The function F_{X}(x) = Pr(X ≤ x) is termed the",
    [
      "Probability density function (PDF)",
      "Complementary cumulative distribution function (CCDF)",
      "Cumulative distribution function (CDF)",
      "Moment generating function (MGF)",
    ],
    2,
    "F_X(x) accumulates probability up to x, which is the CDF."
  ),
  q(
    "w0q9",
    0,
    "random",
    "Consider a possibly complex vector x = [x_{1}, x_{2}, …, x_{N}]. The standard ℓ₂ norm square of this vector, denoted by ‖x‖² = |x_{1}|² + |x_{2}|² + … + |x_{N}|², can also be written as",
    ["xᵀx", "xᴴx", "xxᴴ", "x̄x"],
    1,
    "For a complex vector, ‖x‖² = xᴴx (conjugate transpose times the vector)."
  ),
  q(
    "w0q10",
    0,
    "systems",
    "The digital symbol constellation (1+j, 1−j, −1+j, −1−j) is termed",
    [
      "Binary Phase Shift Keying (BPSK)",
      "Amplitude Modulation (AM)",
      "Frequency Shift Keying (FSK)",
      "Quadrature Phase Shift Keying (QPSK)",
    ],
    3,
    "Four points at ±1 ± j are the QPSK constellation."
  ),

  // ---------------------------------------------------------------- Week 1
  q(
    "w1q1",
    1,
    "systems",
    "Which of the following is NOT a 3G or 3.5G wireless standard?",
    ["HSDPA", "GSM", "HSUPA", "WCDMA"],
    1,
    "GSM is a 2G standard; the rest are 3G/3.5G technologies."
  ),
  q(
    "w1q2",
    1,
    "fading",
    "The probability that the attenuation of the Rayleigh fading channel is worse than 80 dB is approximately",
    ["10^{−2}", "10^{−4}", "10^{−8}", "10^{−10}"],
    2,
    "Attenuation worse than 80 dB means a² < 10^{−8}; for unit Rayleigh gain P(a² < 10^{−8}) ≈ 10^{−8}."
  ),
  q(
    "w1q3",
    1,
    "fading",
    "The probability density function f_{Θ}(θ) of the phase θ of a Rayleigh fading channel coefficient with average gain unity is",
    [
      "2a e^{−a²} for a > 0",
      "e^{−a} for a > 0",
      "(1/2π) e^{−a²/2} for −∞ < a < ∞",
      "1/(2π),  −π < θ < π",
    ],
    3,
    "The phase of a Rayleigh coefficient is uniform over (−π, π), so its density is 1/(2π)."
  ),
  q(
    "w1q4",
    1,
    "systems",
    "What is the data rate of HSDPA?",
    ["200 Kbps", "5–30 Mbps", "384 Kbps", "100 Mbps"],
    1,
    "HSDPA delivers about 5–30 Mbps; 384 kbps is plain 3G and 100 Mbps is LTE."
  ),
  q(
    "w1q5",
    1,
    "random",
    "The real and imaginary parts of the standard wireless channel coefficient described in lectures are assumed to be distributed as",
    [
      "Rayleigh random variables",
      "Uniform random variables",
      "Exponential random variables",
      "Gaussian random variables",
    ],
    3,
    "The real and imaginary parts are independent zero-mean Gaussian variables; the amplitude is Rayleigh."
  ),
  q(
    "w1q6",
    1,
    "fading",
    "The phenomenon in which the channel coefficient is constantly changing is termed as",
    ["Variation", "Modulation", "Fading", "Signaling"],
    2,
    "A time-varying channel coefficient is exactly what we call fading."
  ),
  q(
    "w1q7",
    1,
    "systems",
    "Which of the following is a 2G wireless standard?",
    ["HSDPA", "HSUPA", "WCDMA", "GSM"],
    3,
    "GSM is 2G; HSDPA and HSUPA are 3.5G and WCDMA is 3G."
  ),
  q(
    "w1q8",
    1,
    "systems",
    "What is the approximate data rate of 4G LTE?",
    ["200 Kbps", "384 Kbps", "100 Mbps", "384 Mbps"],
    2,
    "LTE is a 100 Mbps class system (100–200 Mbps in the notes)."
  ),
  q(
    "w1q9",
    1,
    "fading",
    "The probability that the attenuation of the Rayleigh fading channel is worse than 100 dB is approximately",
    ["10^{−10}", "10^{−5}", "10^{−15}", "10^{−20}"],
    0,
    "Worse than 100 dB means a² < 10^{−10}, whose probability is about 10^{−10}."
  ),
  q(
    "w1q10",
    1,
    "systems",
    "The acronym WCDMA stands for",
    [
      "Worldwide Code Development Mission Accomplished",
      "Wideband Code Division Multiple Access",
      "Wireless Interoperability for Cellular Domain Mixed Access",
      "Wireless-Fidelity CDMA",
    ],
    1,
    "WCDMA = Wideband Code Division Multiple Access, the 3G air interface."
  ),

  // ---------------------------------------------------------------- Week 2
  q(
    "w2q1",
    2,
    "diversity",
    "The diversity order d of the AWGN channel y(k) = x(k) + n(k) is",
    ["∞", "1", "0", "2"],
    0,
    "AWGN BER falls exponentially, which corresponds to infinite diversity order."
  ),
  q(
    "w2q2",
    2,
    "fading",
    "At SNR = 30 dB, deep fade occurs when the amplitude a of the Rayleigh fading channel is lower than the threshold",
    ["0.01", "0.001", "0.0178", "0.031622"],
    3,
    "Deep fade is a < 1/√SNR. With SNR = 1000, 1/√1000 ≈ 0.0316."
  ),
  q(
    "w2q3",
    2,
    "ber",
    "What is the approximate SNR required to achieve BER = 10^{−10} for BPSK symbol transmission over an AWGN channel?",
    ["12.5 dB", "14.5 dB", "16.5 dB", "18.5 dB"],
    2,
    "Using BER ≈ ½e^{−SNR/2} = 10^{−10} gives SNR ≈ 45.2, i.e. about 16.5 dB."
  ),
  q(
    "w2q4",
    2,
    "ber",
    "The SNR required to achieve BER = 5 × 10^{−12} over a Rayleigh fading wireless channel of average gain unity is approximately",
    ["80 dB", "90 dB", "100 dB", "110 dB"],
    3,
    "For Rayleigh fading BER ≈ 1/(2·SNR). Setting it to 5×10^{−12} gives SNR = 10^{11} ≈ 110 dB."
  ),
  q(
    "w2q5",
    2,
    "ber",
    "For a given SNR = P/σ², the BER of an AWGN channel can be well approximated as",
    ["(1/2) e^{−SNR/2}", "Q(SNR)", "(1/2) e^{−SNR²/2}", "(1/2) e^{SNR²}"],
    0,
    "The standard high-SNR approximation is BER ≈ ½ e^{−SNR/2}."
  ),
  q(
    "w2q6",
    2,
    "diversity",
    "The diversity order d of the Rayleigh fading channel y(k) = hx(k) + n(k) is",
    ["∞", "1", "0", "2"],
    1,
    "A single fading link has BER ∝ 1/SNR, so its diversity order is 1."
  ),
  q(
    "w2q7",
    2,
    "ber",
    "The BER of a single-antenna Rayleigh fading wireless channel of average power gain unity, i.e. E{|h|²} = 1, at SNR = 70 dB is approximately",
    ["0.000005", "0.001", "5 × 10^{−8}", "0.0005"],
    2,
    "BER ≈ 1/(2·SNR) = 1/(2×10^{7}) = 5×10^{−8}."
  ),
  q(
    "w2q8",
    2,
    "random",
    "The Gaussian Q-function Q(v) is defined as",
    [
      "∫_{−∞}^{v} (1/√(2π)) e^{−t²/2} dt",
      "∫_{0}^{∞} (1/√(2π)) e^{−t²/2} dt",
      "∫_{v}^{∞} (1/√(2π)) e^{−t²/2} dt",
      "∫_{−∞}^{∞} (1/√(2π)) e^{−t²} dt",
    ],
    2,
    "Q(v) is the upper-tail probability of a standard normal variable: ∫ from v to ∞."
  ),
  q(
    "w2q9",
    2,
    "fading",
    "The probability density function f_{A}(a) of the amplitude a of a Rayleigh fading channel coefficient with average gain unity is",
    [
      "2a e^{−a²} for a > 0",
      "e^{−a} for a > 0",
      "(1/2π) e^{−a²/2} for −∞ < a < ∞",
      "1/(2π),  −∞ < a < ∞",
    ],
    0,
    "With unit average gain the Rayleigh amplitude density is 2a e^{−a²}, a ≥ 0."
  ),
  q(
    "w2q10",
    2,
    "ber",
    "The SNR required to achieve BER = 5 × 10^{−5} over a Rayleigh fading wireless channel of average gain unity is approximately",
    ["35 dB", "65 dB", "40 dB", "55 dB"],
    2,
    "1/(2·SNR) = 5×10^{−5} gives SNR = 10^{4}, which is 40 dB."
  ),

  // ---------------------------------------------------------------- Week 3
  q(
    "w3q1",
    3,
    "diversity",
    "Consider an L-antenna wireless fading channel, where h_{i} is the fading coefficient with channel vector h = [h_{1}, h_{2}, …, h_{L}]. Let y_{i} denote the received symbol on antenna i. Let θ_{i} denote the phase of h_{i}. The output of the maximal ratio combiner (MRC) is:",
    [
      "Σ_{i=1}^{L} e^{jθ_{i}} y_{i}",
      "Σ_{i=1}^{L} e^{−jθ_{i}} y_{i}",
      "Σ_{i=1}^{L} (h_{i}^{*}/|h_{i}|) y_{i}",
      "Σ_{i=1}^{L} (h_{i}/|h_{i}|) y_{i}",
    ],
    2,
    "MRC weights each branch by the conjugate channel normalized by its magnitude, h_i*/|h_i|."
  ),
  q(
    "w3q2",
    3,
    "diversity",
    "If the BER of a communication system decreases as 1/SNR³ + 1/SNR⁴, the diversity order of the system is:",
    ["5", "3", "4.5", "6"],
    1,
    "The slowest-decaying term 1/SNR³ dominates at high SNR, so d = 3."
  ),
  q(
    "w3q3",
    3,
    "diversity",
    "Consider a wireless system with L = 4 antennas and channel coefficients h_{1} = 2 + 2j, h_{2} = −2 − 2j, h_{3} = −2 + 2j and h_{4} = 2 − 2j. Let the noise variance σ² = 2 and transmit power P = −3 dB. The SNR at the output of the MRC is approximately:",
    ["9 dB", "3 dB", "6 dB", "12 dB"],
    0,
    "‖h‖² = 4×8 = 32, P = 0.5, σ² = 2, so SNR = 32×0.5/2 = 8 ≈ 9 dB."
  ),
  q(
    "w3q4",
    3,
    "diversity",
    "The approximate BER for high SNR in a system with L = 4 independently fading receive antennas is:",
    ["35 / (16 · SNR⁴)", "5 / (4 · SNR²)", "1 / (4 · SNR)", "(1 / SNR) · e^{−SNR}"],
    0,
    "With L = 4, BER ≈ C(7,4)/(2⁴ SNR⁴) = 35/(16 SNR⁴)."
  ),
  q(
    "w3q5",
    3,
    "diversity",
    "What is the approximate BER in a wireless system with L = 2 receive antennas for SNR = 30 dB?",
    ["3.5 × 10^{−5}", "6 × 10^{−7}", "7.5 × 10^{−7}", "1.5 × 10^{−6}"],
    2,
    "BER ≈ 3/(4 SNR²). With SNR = 1000 this is 3/(4×10⁶) = 7.5×10^{−7}."
  ),
  q(
    "w3q6",
    3,
    "diversity",
    "The approximate BER for high SNR in a system with L = 2 independently fading receive antennas is:",
    ["5 / (4 · SNR²)", "35 / (16 · SNR⁴)", "(1 / SNR²) · e^{−SNR²}", "3 / (4 · SNR²)"],
    3,
    "For L = 2 the high-SNR result is C(3,2)/(4 SNR²) = 3/(4 SNR²)."
  ),
  q(
    "w3q7",
    3,
    "diversity",
    "Consider an L-antenna wireless fading channel, where h_{i} is the fading coefficient and y_{i} is the received symbol on antenna i. Let θ_{i} denote the phase of h_{i}. The output of the equal gain combiner is:",
    [
      "Σ_{i=1}^{L} e^{jθ_{i}} y_{i}",
      "Σ_{i=1}^{L} e^{−jθ_{i}} y_{i}",
      "Σ_{i=1}^{L} h_{i}^{*} y_{i}",
      "Σ_{i=1}^{L} h_{i} y_{i}",
    ],
    1,
    "EGC corrects only the phase of each branch, so it multiplies y_i by e^{−jθ_i}."
  ),
  q(
    "w3q8",
    3,
    "diversity",
    "If the BER of a communication system decreases as 1/SNR⁴ + 1/SNR⁵, the diversity order of the system is:",
    ["2", "4", "8", "12"],
    1,
    "The dominant high-SNR term is 1/SNR⁴, hence the diversity order is 4."
  ),
  q(
    "w3q9",
    3,
    "diversity",
    "Consider a wireless system with carrier frequency f_{c} = 30 GHz. For independent fading across antennas, what is the minimum antenna spacing required?",
    ["2.5 cm", "10 cm", "5 cm", "0.5 cm"],
    3,
    "λ = c/f_c = 0.01 m = 1 cm, so λ/2 = 0.5 cm."
  ),
  q(
    "w3q10",
    3,
    "fading",
    "At SNR = 100 dB, deep fade occurs when the amplitude a of the Rayleigh fading channel is lower than the threshold:",
    ["0.01", "0.001", "0.00001", "0.000001"],
    2,
    "a < 1/√SNR = 1/10⁵ = 0.00001 for SNR = 100 dB."
  ),

  // ---------------------------------------------------------------- Week 4
  q(
    "w4q1",
    4,
    "channel",
    "For a frequency-selective wireless channel",
    [
      "Delay spread is smaller than coherence time",
      "Coherence bandwidth is lower than signal bandwidth",
      "Coherence time is smaller than symbol time",
      "Signal bandwidth is lower than coherence bandwidth",
    ],
    1,
    "Frequency selectivity means B_s > B_c, i.e. coherence bandwidth is below the signal bandwidth."
  ),
  q(
    "w4q2",
    4,
    "channel",
    "For a flat-fading wireless channel",
    [
      "Delay spread is smaller than coherence time",
      "Coherence bandwidth is lower than signal bandwidth",
      "Coherence time is smaller than symbol time",
      "Signal bandwidth is lower than coherence bandwidth",
    ],
    3,
    "Flat fading requires B_s < B_c (equivalently delay spread < symbol time)."
  ),
  q(
    "w4q3",
    4,
    "channel",
    "Consider a channel with coherence bandwidth 500 kHz. The delay spread of this channel is approximately equal to",
    ["10 μs", "2 μs", "1.25 μs", "5 μs"],
    1,
    "B_c ≈ 1/τ, so τ ≈ 1/(500 kHz) = 2 μs."
  ),
  q(
    "w4q4",
    4,
    "diversity",
    "Consider a wireless system with carrier frequency f_{c} = 5.0 GHz. For independent fading across antennas, what is the minimum antenna spacing required?",
    ["3 cm", "9 cm", "15 cm", "1 cm"],
    0,
    "λ = 3×10⁸/(5×10⁹) = 6 cm, so spacing λ/2 = 3 cm."
  ),
  q(
    "w4q5",
    4,
    "channel",
    "When symbol time is much larger than the delay spread, the resulting wireless channel is",
    ["Frequency Selective Fading", "Fast Fading", "Rayleigh Fading", "Flat Fading"],
    3,
    "A long symbol compared with the delay spread gives flat fading."
  ),
  q(
    "w4q6",
    4,
    "diversity",
    "The approximate BER for a high SNR value 40 dB in a system with L = 3 independently fading receive antennas is",
    ["1.25 × 10^{−12}", "2.5 × 10^{−10}", "5.75 × 10^{−9}", "7.25 × 10^{−11}"],
    0,
    "BER ≈ C(5,3)/(8 SNR³) = 10/(8×10^{12}) = 1.25×10^{−12}."
  ),
  q(
    "w4q7",
    4,
    "channel",
    "For a frequency-selective wireless channel",
    [
      "Doppler bandwidth is smaller than signal bandwidth",
      "Symbol time is much larger than the delay spread",
      "Symbol time is comparable to delay spread or smaller",
      "Doppler bandwidth is larger than signal bandwidth",
    ],
    2,
    "When the symbol time is comparable to or shorter than the delay spread, ISI appears."
  ),
  q(
    "w4q8",
    4,
    "channel",
    "Time selective fading occurs due to",
    ["Frequency selective wireless channel", "Coherence Bandwidth", "Doppler Shift", "Inter Symbol Interference"],
    2,
    "Mobility produces Doppler shift, which makes the channel change with time."
  ),
  q(
    "w4q9",
    4,
    "diversity",
    "Consider a wireless system with L = 4 antennas and channel coefficients h_{1} = 2 + j, h_{2} = −1 − 2j, h_{3} = −2 + j and h_{4} = 1 − 2j. Let the noise variance σ² = 1/2 and transmit power P = 3 dB. The SNR at the output of the MRC is approximately",
    ["13 dB", "16 dB", "19 dB", "25 dB"],
    2,
    "‖h‖² = 4×5 = 20, P = 2, σ² = 0.5, so SNR = 80 ≈ 19 dB."
  ),
  q(
    "w4q10",
    4,
    "diversity",
    "What is the approximate SNR required to achieve BER = (3/16) × 10^{−8} in a wireless system with L = 2 receive antennas and maximum ratio combining?",
    ["30 dB", "56 dB", "60 dB", "43 dB"],
    3,
    "3/(4 SNR²) = (3/16)×10^{−8} gives SNR = 2×10⁴ ≈ 43 dB."
  ),

  // ---------------------------------------------------------------- Week 5
  q(
    "w5q1",
    5,
    "cdma",
    "CDMA technology is predominantly used in which generation of wireless systems?",
    ["1G", "4G", "2G", "3G"],
    3,
    "CDMA is the 3G multiple-access technology (WCDMA, CDMA2000)."
  ),
  q(
    "w5q2",
    5,
    "channel",
    "Time selective fading in a wireless channel leads to",
    ["Time Varying Channel", "Frequency selective wireless channel", "Doppler Shift", "Inter Symbol Interference"],
    0,
    "Time-selective fading means the channel response changes with time."
  ),
  q(
    "w5q3",
    5,
    "cdma",
    "Consider codes c_{0} = [1, −1, −1, 1], c_{1} = [−1, −1, 1, 1] and symbols −1, 2 for users 0 and 1, respectively. The net transmitted signal is given as:",
    ["[−3, −1, 1, 3]", "[1, −3, 3, 1]", "[3, −1, −3, 1]", "[−3, −1, 3, 1]"],
    3,
    "−1·c₀ + 2·c₁ = [−3, −1, 3, 1]."
  ),
  q(
    "w5q4",
    5,
    "cdma",
    "Which receiver is employed in CDMA systems to exploit multi-path diversity?",
    ["Zero-forcing receiver", "LMMSE receiver", "Rake receiver", "Thresholding receiver"],
    2,
    "The Rake receiver correlates with delayed code copies and combines the multipath taps."
  ),
  q(
    "w5q5",
    5,
    "cdma",
    "Auto-correlation of the PN sequence of length 255 for a non-zero shift is",
    ["1/255", "−1/255", "0", "2/255"],
    1,
    "A maximal-length PN sequence has autocorrelation −1/N at every non-zero shift."
  ),
  q(
    "w5q6",
    5,
    "channel",
    "Consider a mobile user moving with velocity 80 kmph at carrier frequency 15 GHz and an angle of 30°. The coherence time of the channel is",
    ["0.8 ms", "1.25 ms", "0.045 ms", "0.26 ms"],
    3,
    "v = 22.2 m/s, F_d = (v cos30°/c)f_c ≈ 962 Hz, so T_c = 1/(4F_d) ≈ 0.26 ms."
  ),
  q(
    "w5q7",
    5,
    "cdma",
    "Consider codes c_{0} = [−1, 1, 1, −1], c_{1} = [1, 1, 1, 1] and symbols −5, 8 for users 0 and 1, respectively. The net transmitted signal is given as:",
    ["[−3, 1, 3, 1, 3, −3]", "[13, 3, 3, 13]", "[13, −3, −3, 13]", "[3, −1, 3, 1, 3, −3]"],
    1,
    "−5·c₀ + 8·c₁ = [5+8, −5+8, −5+8, 5+8] = [13, 3, 3, 13]."
  ),
  q(
    "w5q8",
    5,
    "cdma",
    "Consider the linear feedback shift register (LFSR) with state X_{i−1}X_{i−2}X_{i−3}X_{i−4} and X_{i} = X_{i−3} ⊕ X_{i−4}. Given that the current state is 1100, the next state of the LFSR is:",
    ["0110", "1110", "1010", "1100"],
    0,
    "X_i = 0 ⊕ 0 = 0; shift in the new bit: 0 1 1 0."
  ),
  q(
    "w5q9",
    5,
    "cdma",
    "Consider a 2-user downlink CDMA scenario with desired user power P_{0} = 15 dB, interfering user power P_{1} = 12 dB, desired user channel coefficient h = 1/(2√2) − j/(2√2), noise power σ² = 4 and spreading code length N = 8. The SINR of desired user 0 is:",
    ["12 dB", "3 dB", "6 dB", "9 dB"],
    3,
    "|h|² = 1/4. SINR = N|h|²P₀/(σ² + |h|²P₁) = 8×0.25×31.62/(4+0.25×15.85) ≈ 7.94 ≈ 9 dB."
  ),
  q(
    "w5q10",
    5,
    "channel",
    "Consider a channel with coherence bandwidth 200 kHz. The delay spread of this channel is approximately equal to",
    ["10 μs", "2.5 μs", "1.25 μs", "5 μs"],
    3,
    "τ ≈ 1/B_c = 1/(200 kHz) = 5 μs."
  ),

  // ---------------------------------------------------------------- Week 6
  q(
    "w6q1",
    6,
    "mimo",
    "Consider a MIMO system with receive vector y and channel matrix H. The estimate x̂ of the transmit vector obtained using the zero-forcing (ZF) receiver is given as",
    ["H(H^{H}H)^{−1}y", "(HH^{H})^{−1}Hy", "(H^{H}H)^{−1}H^{H}y", "(H^{H}H)^{−1}Hy"],
    2,
    "The ZF receiver applies the pseudo-inverse (HᴴH)⁻¹Hᴴ to y."
  ),
  q(
    "w6q2",
    6,
    "mimo",
    "The special case of a MIMO system with a single transmit antenna and multiple receive antennas is termed as",
    [
      "MIMO - Multiple Input Multiple Output",
      "MISO - Multiple Input Single Output",
      "SIMO - Single Input Multiple Output",
      "SISO - Single Input Single Output",
    ],
    2,
    "One transmit antenna and many receive antennas is SIMO."
  ),
  q(
    "w6q3",
    6,
    "cdma",
    "If the total number of runs in a PN sequence is 512, the number of runs of length 4 is",
    ["64", "128", "32", "256"],
    2,
    "Half the runs have length 1, a quarter length 2, and so on: 512/2⁴ = 32 runs of length 4."
  ),
  q(
    "w6q4",
    6,
    "mimo",
    "The size of the noise vector at the receiver of a 6×2 MIMO system is",
    ["vector of size 6", "scalar quantity", "6×2 matrix", "vector of size 2"],
    0,
    "With 6 receive antennas, the noise vector has 6 entries (one per receive branch)."
  ),
  q(
    "w6q5",
    6,
    "mimo",
    "In a 3×2 MIMO system with IID noise elements and noise variance σ² = 3 dB, the noise covariance matrix is given as",
    ["(1/2) I_{2×2}", "2 I_{3×3}", "(1/2) I_{3×3}", "(1/2) I_{4×4}"],
    1,
    "σ² = 3 dB = 2 and there are 3 receive antennas, so E{wwᴴ} = 2 I_{3×3}."
  ),
  q(
    "w6q6",
    6,
    "svd",
    "Consider the MIMO channel matrix H with singular value decomposition H = UΣV^{H}. At the transmitter, the pre-processing or precoding matrix that can be used is",
    ["U", "V", "U^{H}", "Σ"],
    1,
    "Precoding with x = Vx̃ diagonalizes the channel because VᴴV = I."
  ),
  q(
    "w6q7",
    6,
    "mimo",
    "The size of the receive vector in a 6×4 MIMO system is",
    ["scalar quantity", "vector of size 6", "vector of size 4", "6×4 matrix"],
    1,
    "A 6×4 system means 6 receive antennas, so y is a 6×1 vector."
  ),
  q(
    "w6q8",
    6,
    "mimo",
    "The special case of a MIMO system with a single receive antenna and multiple transmit antennas is termed as",
    [
      "MIMO - Multiple Input Multiple Output",
      "SIMO - Single Input Multiple Output",
      "MISO - Multiple Input Single Output",
      "SISO - Single Input Single Output",
    ],
    2,
    "Many transmit antennas and one receive antenna is MISO."
  ),
  q(
    "w6q9",
    6,
    "mimo",
    "Consider the MIMO channel matrix H = [[4, −1], [−1, 2], [3, 2]]. The corresponding zero-forcing receiver matrix is:",
    [
      "[[4/26, −1/26, 3/26], [−1/9, 2/9, 2/9]]",
      "[[4/9, −1/9, 3/9], [−1/26, 2/26, 2/26]]",
      "[[4/26, −1/9], [−1/26, 2/9], [3/26, 2/9]]",
      "(1/26) [[4, −1, 3], [−1, 2, 2]]",
    ],
    0,
    "HᴴH = diag(26, 9), so (HᴴH)⁻¹Hᴴ gives [[4/26, −1/26, 3/26], [−1/9, 2/9, 2/9]]."
  ),
  q(
    "w6q10",
    6,
    "mimo",
    "The pseudo-inverse of the channel matrix H is",
    ["(H^{H}H)^{−1}H^{H}", "H(H^{H}H)^{−1}", "(HH^{H})^{−1}H^{H}", "(H^{H}H)^{−1}H"],
    0,
    "The left pseudo-inverse is (HᴴH)⁻¹Hᴴ; it satisfies (HᴴH)⁻¹Hᴴ · H = I."
  ),

  // ---------------------------------------------------------------- Week 7
  q(
    "w7q1",
    7,
    "svd",
    "Alamouti code is",
    ["Convolutional Code", "Turbo Code", "Space-Time Trellis Code", "Orthogonal Space-Time Block Code"],
    3,
    "Alamouti signalling is a 2×1 orthogonal space-time block code (OSTBC)."
  ),
  q(
    "w7q2",
    7,
    "mimo",
    "Consider a 4×3 MIMO channel with a zero-forcing receiver. What is the BER for BPSK transmission given SNR = 20 dB?",
    ["5 × 10^{−4}", "1.25 × 10^{−6}", "7.5 × 10^{−5}", "12.5 × 10^{−11}"],
    2,
    "L = r − t + 1 = 2, so BER ≈ 3/(4 SNR²) = 3/(4×10⁴) = 7.5×10^{−5}."
  ),
  q(
    "w7q3",
    7,
    "svd",
    "Consider a 1×2 Alamouti coded MISO system with channel h = [h_{1}, h_{2}]. The output BER for each BPSK symbol, for a given SNR, is",
    ["3 / SNR²", "3 / (4 · SNR²)", "1 / (2 · SNR)", "5 / (4 · SNR²)"],
    0,
    "For Alamouti with two transmit antennas, BER = C(3,2)/(2·½·SNR)² = 3/SNR²."
  ),
  q(
    "w7q4",
    7,
    "svd",
    "The singular value decomposition (SVD) exists for",
    ["Only square matrices", "Only full rank matrices", "Any matrix", "Only non-singular matrices"],
    2,
    "Every matrix has an SVD, including rectangular and rank-deficient matrices."
  ),
  q(
    "w7q5",
    7,
    "svd",
    "Consider the MIMO channel matrix H with SVD H = UΣV^{H}. The matrix V is a",
    ["Unitary matrix", "Diagonal matrix", "Positive semi-definite matrix", "Hermitian symmetric matrix"],
    0,
    "V satisfies VᴴV = VVᴴ = I, so it is unitary."
  ),
  q(
    "w7q6",
    7,
    "svd",
    "Consider a 1×2 MISO system with channel h = [h_{1}, h_{2}], total power P and noise variance σ². The output SNR for each symbol after combining in an Alamouti coded system is",
    ["(‖h‖²P)/σ²", "(2‖h‖²P)/σ²", "(‖h‖²P)/(4σ²)", "(1/2)(‖h‖²P)/σ²"],
    3,
    "Alamouti splits the total power across two time slots, so each symbol gets half the MRC SNR."
  ),
  q(
    "w7q7",
    7,
    "svd",
    "Consider a 1×2 MISO system with channel h = [h_{1}, h_{2}], total power P and noise variance σ². The output SNR for each symbol after combining in a transmit beamforming system is",
    ["(‖h‖²P)/σ²", "(2‖h‖²P)/σ²", "(‖h‖²P)/(4σ²)", "(1/2)(‖h‖²P)/σ²"],
    0,
    "Transmit beamforming achieves the full MRC SNR, ‖h‖²P/σ², when CSI is available."
  ),
  q(
    "w7q8",
    7,
    "svd",
    "Consider total transmit power P = 15 dB = 32 and noise power σ² = −3 dB = 1/2 in a 2×2 MIMO channel with singular values λ_{1} = 1/4 and λ_{2} = 1/(4√2). The optimal power values for the strongest and weakest singular modes, respectively, are",
    ["24, 8", "32, 0", "18, 14", "20, 12"],
    3,
    "Water filling gives P₁ = 1/μ − σ²/λ₁² and P₂ = 1/μ − σ²/λ₂²; with P₁+P₂ = 32, 1/μ = 28, so P₁ = 20 and P₂ = 12."
  ),
  q(
    "w7q9",
    7,
    "svd",
    "Consider symbols x_{1} = 2 − 2j and x_{2} = −2 + 2j for an Alamouti coded 1×2 wireless system. The symbol vector transmitted during the second time instant is given as",
    ["[2 − 2j ; 2 + 2j]", "[2 + 2j ; 2 + 2j]", "[2 + 2j ; 2 − 2j]", "[2 − 2j ; 2 − 2j]"],
    1,
    "At time 2 Alamouti sends [−x₂* ; x₁*] = [2+2j ; 2+2j]."
  ),
  q(
    "w7q10",
    7,
    "svd",
    "Consider SNR = 40 dB in a 1×2 MISO system. The BER with transmit beamforming is approximately",
    ["2.5 × 10^{−8}", "7.5 × 10^{−9}", "5.0 × 10^{−8}", "1.25 × 10^{−7}"],
    1,
    "L = 2 beamforming: BER ≈ 3/(4 SNR²). With SNR = 10⁴ this is 7.5×10^{−9}."
  ),

  // ---------------------------------------------------------------- Week 8
  q(
    "w8q1",
    8,
    "ofdm",
    "Orthogonal Frequency Division Multiplexing (OFDM) in a wireless system aims to overcome",
    ["Time Varying Channel", "Multi-path propagation", "Inter-symbol Interference", "Multi-user Interference"],
    2,
    "OFDM lengthens the symbol on each narrow subcarrier, which removes ISI."
  ),
  q(
    "w8q2",
    8,
    "ofdm",
    "Which operation is employed in the transmitter of an OFDM wireless system?",
    ["Fast Fourier Transform (FFT)", "Inverse Fast Fourier Transform (IFFT)", "Fourier Transform", "Laplace Transform"],
    1,
    "The transmitter maps symbols to time samples with the IFFT."
  ),
  q(
    "w8q3",
    8,
    "ofdm",
    "Consider a cyclic prefix (CP) OFDM system. The frequency selective channel has taps h(0), h(1), h(2), h(3). Let the number of subcarriers be N and the cyclic prefix length be 5. The output symbol y(1) at time instant 1 in a noiseless scenario is",
    [
      "h(0)x(2) + h(1)x(1) + h(2)x(0)",
      "h(0)x(0) + h(1)x(1) + h(2)x(2) + h(3)x(3)",
      "h(0)x(1) + h(1)x(0)",
      "h(0)x(1) + h(1)x(0) + h(2)x(N−1) + h(3)x(N−2)",
    ],
    3,
    "The CP makes the convolution circular, so the negative indices wrap around to the end of the block."
  ),
  q(
    "w8q4",
    8,
    "ofdm",
    "Consider bandwidth B = 20 MHz and N = 1024 subcarriers in an OFDM system with 128 samples in the cyclic prefix. The OFDM symbol time with cyclic prefix is approximately",
    ["16.8 μs", "90.2 μs", "156.6 μs", "57.6 μs"],
    3,
    "Sample time 1/B = 50 ns and N + CP = 1152 samples, giving 57.6 μs."
  ),
  q(
    "w8q5",
    8,
    "ofdm",
    "Consider a CP-OFDM system with channel taps h(0), h(1), h(2), h(3), N subcarriers and cyclic prefix length 5. The output symbol y(0) at time instant 0 in a noiseless scenario is",
    [
      "h(0)x(2) + h(1)x(1) + h(2)x(0)",
      "h(0)x(0) + h(1)x(1) + h(2)x(2) + h(3)x(3)",
      "h(0)x(0) + h(1)x(N−1) + h(2)x(N−2) + h(3)x(N−3)",
      "h(0)x(1) + h(1)x(0) + h(2)x(N−1) + h(3)x(N−2)",
    ],
    2,
    "At n = 0 the delayed taps read the previous OFDM block, which the CP copies to the end of the symbol."
  ),
  q(
    "w8q6",
    8,
    "ofdm",
    "Which operation is employed in the receiver of an OFDM wireless system?",
    ["Fast Fourier Transform (FFT)", "Fourier Transform", "Inverse Fast Fourier Transform (IFFT)", "Laplace Transform"],
    0,
    "The receiver converts time samples back to subcarrier symbols with the FFT."
  ),
  q(
    "w8q7",
    8,
    "ofdm",
    "Consider an OFDM system with channel taps h(0) = 2 − 2j and h(1) = 2 + 2j in a system with N = 4 subcarriers. The coefficient H(3) for subcarrier k = 3 is",
    ["−4 + 4j", "−4 − 4j", "0", "4 − 4j"],
    2,
    "H(3) = h(0) + h(1)e^{−j3π/2} = (2−2j) + (2+2j)j = 0."
  ),
  q(
    "w8q8",
    8,
    "ofdm",
    "Consider an OFDM system with noise power σ² = −3 dB, number of channel taps L = 4, N = 256 subcarriers and transmit power P = 12 dB per subcarrier. Each channel tap is IID Rayleigh with E{|h(i)|²} = 8. The approximate average output SNR per subcarrier is",
    ["18 dB", "15 dB", "6 dB", "9 dB"],
    2,
    "Average SNR = L·E{|h|²}·P/(N·σ²) = 4×8×15.85/(256×0.5) ≈ 3.96 ≈ 6 dB."
  ),
  q(
    "w8q9",
    8,
    "ofdm",
    "Consider bandwidth B = 40 MHz and N = 256 subcarriers in an OFDM system with 32 samples in the cyclic prefix. The OFDM symbol time with cyclic prefix is approximately",
    ["56.6 μs", "7.2 μs", "14.4 μs", "24.8 μs"],
    1,
    "Sample time 1/B = 25 ns and N + CP = 288, so the symbol lasts 7.2 μs."
  ),
  q(
    "w8q10",
    8,
    "ofdm",
    "Consider an OFDM system with channel taps h(0) = 1 + 2j and h(1) = −2 + j in a system with N = 4 subcarriers. The coefficient H(3) for subcarrier k = 3 is",
    ["−4 − 4j", "4 + 4j", "−4 + 4j", "0"],
    3,
    "H(3) = (1+2j) + (−2+j)e^{−j3π/2} = (1+2j) + (−2+j)j = 0."
  ),
];

export default QUESTIONS;
