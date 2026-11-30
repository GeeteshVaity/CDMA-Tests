// 75 additional questions written from the CDMA-MIMO-OFDM notes.
// Same shape as the exam bank, with source: "new".

const TOPIC_WEEK = {
  systems: 0,
  random: 0,
  fading: 1,
  ber: 2,
  diversity: 3,
  channel: 4,
  cdma: 5,
  mimo: 6,
  svd: 7,
  ofdm: 8,
};

const n = (id, topic, question, options, answer, explanation) => ({
  id,
  week: TOPIC_WEEK[topic],
  topic,
  question,
  options,
  answer,
  explanation,
  source: "new",
});

export const NEW_QUESTIONS = [
  // ------------------------------------------------------------- Systems (7)
  n(
    "n01",
    "systems",
    "What is the approximate data rate of GPRS, the 2.5G packet data service?",
    ["10 kbps", "50 kbps", "200 kbps", "384 kbps"],
    1,
    "The notes place GPRS at roughly 50 kbps."
  ),
  n(
    "n02",
    "systems",
    "What is the approximate data rate of EDGE?",
    ["50 kbps", "100 kbps", "200 kbps", "384 kbps"],
    2,
    "EDGE (Enhanced Data for GSM Evolution) reaches about 200 kbps."
  ),
  n(
    "n03",
    "systems",
    "What is the approximate data rate of a 3G WCDMA/UMTS system?",
    ["100 kbps", "384 kbps", "5 Mbps", "100 Mbps"],
    1,
    "3G systems such as WCDMA and CDMA2000 provide about 384 kbps."
  ),
  n(
    "n04",
    "systems",
    "The acronym WiMAX stands for",
    [
      "Worldwide Interoperability for Microwave Access",
      "Wireless Multiple Access",
      "Worldwide Internet Microwave Exchange",
      "Wireless Interoperability for Mobile Access",
    ],
    0,
    "WiMAX = Worldwide Interoperability for Microwave Access, a 4G-era broadband standard."
  ),
  n(
    "n05",
    "systems",
    "Which of the following is a 4G wireless standard?",
    ["GSM", "WCDMA", "LTE", "HSDPA"],
    2,
    "LTE is 4G; GSM is 2G and WCDMA/HSDPA are 3G/3.5G."
  ),
  n(
    "n06",
    "systems",
    "First-generation (1G) analog systems primarily used which multiple-access scheme?",
    ["FDMA", "TDMA", "CDMA", "OFDMA"],
    0,
    "1G divided the spectrum into frequency channels, i.e. FDMA."
  ),
  n(
    "n07",
    "systems",
    "GSM separates users using which multiple-access scheme?",
    ["FDMA", "TDMA", "CDMA", "OFDMA"],
    1,
    "GSM assigns each user a time slot, so it uses TDMA."
  ),

  // -------------------------------------------------------------- Random (7)
  n(
    "n08",
    "random",
    "For a Rayleigh fading coefficient normalized to unit average gain, E{|h|²} equals",
    ["0", "1/2", "1", "2"],
    2,
    "Unit average gain means E{|h|²} = E{a²} = 1."
  ),
  n(
    "n09",
    "random",
    "The phase θ of a Rayleigh fading coefficient with unit average gain is uniformly distributed over",
    ["0 < θ < π", "−π/2 < θ < π/2", "−π < θ < π", "0 < θ < 2π"],
    2,
    "The phase density is 1/(2π) over (−π, π)."
  ),
  n(
    "n10",
    "random",
    "If X is a zero-mean Gaussian random variable with variance σ², then Var(X) equals",
    ["σ", "σ²", "2σ²", "1/σ²"],
    1,
    "By definition, the second parameter of N(0, σ²) is the variance."
  ),
  n(
    "n11",
    "random",
    "The value of the Gaussian Q-function at zero, Q(0), is",
    ["0", "1", "0.25", "0.5"],
    3,
    "The standard normal density is symmetric, so half its mass lies above zero."
  ),
  n(
    "n12",
    "random",
    "The sum of two independent Gaussian random variables is",
    ["Gaussian", "Uniform", "Rayleigh", "Exponential"],
    0,
    "Gaussian random variables are closed under addition."
  ),
  n(
    "n13",
    "random",
    "The Rayleigh amplitude density f_{A}(a) = 2a e^{−a²}, a ≥ 0, corresponds to an average channel gain E{|h|²} of",
    ["1/2", "1/√2", "1", "2"],
    2,
    "Integrating a²·2a e^{−a²} over a ≥ 0 gives 1, so the average gain is unity."
  ),
  n(
    "n14",
    "random",
    "For unit-average-gain Rayleigh fading, the probability that the amplitude is below 0.1, i.e. P(a < 0.1), is approximately",
    ["0.1", "0.01", "0.001", "0.0001"],
    1,
    "P(a < 0.1) = 1 − e^{−0.01} ≈ 0.01."
  ),

  // -------------------------------------------------------------- Fading (8)
  n(
    "n15",
    "fading",
    "A wireless link is in deep fade when the received signal power drops below the noise power. In terms of amplitude and SNR, this condition is",
    ["a < 1/SNR", "a < 1/SNR²", "a < 1/√SNR", "a < √SNR"],
    2,
    "a²P < σ² gives a² < 1/SNR, hence a < 1/√SNR."
  ),
  n(
    "n16",
    "fading",
    "At SNR = 20 dB, the probability of deep fade in a unit-gain Rayleigh channel is approximately",
    ["0.1", "0.01", "0.001", "0.0001"],
    1,
    "For high SNR, P(deep fade) ≈ 1/SNR = 1/100 = 0.01."
  ),
  n(
    "n17",
    "fading",
    "For a single-antenna Rayleigh fading channel, the high-SNR BER decays as",
    ["1/SNR²", "1/SNR", "e^{−SNR}", "a constant"],
    1,
    "Fading turns the exponential AWGN decay into a slow 1/SNR decay."
  ),
  n(
    "n18",
    "fading",
    "The probability that the attenuation of a unit-gain Rayleigh channel is worse than 40 dB is approximately",
    ["10^{−2}", "10^{−3}", "10^{−4}", "10^{−5}"],
    2,
    "Worse than 40 dB means a² < 10^{−4}, whose probability is about 10^{−4}."
  ),
  n(
    "n19",
    "fading",
    "Fading in a multipath wireless channel is mainly caused by",
    [
      "Frequency offset in the oscillator",
      "Destructive interference of delayed multipath copies",
      "Thermal noise in the receiver",
      "Antenna impedance mismatch",
    ],
    1,
    "Delayed copies add with different phases; when they cancel, the received power drops."
  ),
  n(
    "n20",
    "fading",
    "Two equal-strength paths arrive with delays 0 and 1/(2f_{c}). The complex channel coefficient h is",
    ["0", "1", "2", "1 + j"],
    0,
    "The second path gets phase e^{−jπ} = −1, so h = 1 − 1 = 0: total destructive interference."
  ),
  n(
    "n21",
    "fading",
    "The phase θ of a unit-gain Rayleigh fading coefficient has the probability density",
    ["2a e^{−a²}", "e^{−a}", "(1/2π) e^{−a²/2}", "1/(2π)"],
    3,
    "The phase is uniform, so f_Θ(θ) = 1/(2π)."
  ),
  n(
    "n22",
    "fading",
    "Which statement about a Rayleigh fading coefficient is correct?",
    [
      "Its amplitude is Gaussian and its phase is Rayleigh",
      "Its amplitude is Rayleigh and its phase is uniform",
      "Both its amplitude and phase are uniform",
      "Its amplitude is uniform and its phase is Gaussian",
    ],
    1,
    "The real and imaginary parts are Gaussian, which makes the amplitude Rayleigh and the phase uniform."
  ),

  // ----------------------------------------------------------------- BER (8)
  n(
    "n23",
    "ber",
    "In BPSK with average power P, bit 1 is mapped to",
    ["+√P", "0", "−√P", "2√P"],
    2,
    "The notes map bit 0 to +√P and bit 1 to −√P."
  ),
  n(
    "n24",
    "ber",
    "For BPSK over an AWGN channel, the bit error rate is",
    ["Q(SNR)", "Q(√SNR)", "Q(SNR²)", "1/(2·SNR)"],
    1,
    "The decision variable is corrupted by noise of power σ², giving BER = Q(√(P/σ²)) = Q(√SNR)."
  ),
  n(
    "n25",
    "ber",
    "As SNR grows, the BER of BPSK over AWGN falls",
    ["Linearly", "Like 1/SNR", "Exponentially", "Like 1/SNR²"],
    2,
    "The Q-function tail behaves like e^{−SNR/2}, an exponential decay."
  ),
  n(
    "n26",
    "ber",
    "Using the approximation BER ≈ ½e^{−SNR/2}, what BER is predicted for BPSK over AWGN at SNR = 14.2 dB?",
    ["10^{−4}", "10^{−6}", "10^{−8}", "10^{−10}"],
    1,
    "SNR = 10^{1.42} ≈ 26.3, so ½e^{−13.15} ≈ 9.7×10^{−7}, i.e. about 10^{−6}."
  ),
  n(
    "n27",
    "ber",
    "The SNR required for BER = 10^{−6} over an AWGN channel is approximately",
    ["10 dB", "14.2 dB", "20 dB", "26.2 dB"],
    1,
    "½e^{−SNR/2} = 10^{−6} gives SNR ≈ 26.24, which is 14.2 dB."
  ),
  n(
    "n28",
    "ber",
    "The SNR required for BER = 10^{−6} over a single-antenna Rayleigh fading channel is approximately",
    ["14.2 dB", "40 dB", "57 dB", "100 dB"],
    2,
    "1/(2·SNR) = 10^{−6} gives SNR = 5×10⁵, about 57 dB."
  ),
  n(
    "n29",
    "ber",
    "How much extra SNR does a single-antenna Rayleigh channel need compared with AWGN to reach BER = 10^{−6}?",
    ["10 dB", "20 dB", "30 dB", "43 dB"],
    3,
    "57 dB (fading) minus about 14 dB (AWGN) leaves roughly 43 dB."
  ),
  n(
    "n30",
    "ber",
    "When the fading amplitude is a = 0.5, the instantaneous SNR is reduced by",
    ["3 dB", "6 dB", "9 dB", "12 dB"],
    1,
    "The SNR scales with a² = 0.25, a 6 dB loss."
  ),

  // ----------------------------------------------------------- Diversity (8)
  n(
    "n31",
    "diversity",
    "For a receive antenna array with channel vector h, the maximal ratio combining weight vector is",
    ["w = h", "w = h/‖h‖", "w = 1/h", "w = h²"],
    1,
    "MRC aligns the combine vector with the channel: w = h/‖h‖."
  ),
  n(
    "n32",
    "diversity",
    "The SNR at the output of an L-branch MRC combiner is",
    ["‖h‖²P/σ²", "P/σ²", "‖h‖P/σ²", "L²P/σ²"],
    0,
    "MRC coherently adds the branch amplitudes, giving SNR = ‖h‖²P/σ²."
  ),
  n(
    "n33",
    "diversity",
    "A system with L independent receive antennas and MRC has diversity order",
    ["1", "2", "L", "L²"],
    2,
    "Each independent branch adds one order of diversity, so d = L."
  ),
  n(
    "n34",
    "diversity",
    "At high SNR, the BER of an L-antenna diversity system is proportional to",
    ["1/SNR", "1/SNR²", "1/SNR^{L}", "e^{−SNR}"],
    2,
    "L independent links make the deep-fade probability scale as SNR^{−L}."
  ),
  n(
    "n35",
    "diversity",
    "With L = 2 receive antennas, the SNR needed for BER = 10^{−6} is approximately",
    ["20 dB", "29.4 dB", "40 dB", "57 dB"],
    1,
    "Solving 3/(4·SNR²) = 10^{−6} gives SNR ≈ 866, about 29.4 dB."
  ),
  n(
    "n36",
    "diversity",
    "At f_{c} = 900 MHz, the minimum spacing for independent fading is about",
    ["3.3 cm", "8.3 cm", "16.7 cm", "33.3 cm"],
    2,
    "λ = 33.3 cm, so λ/2 ≈ 16.7 cm."
  ),
  n(
    "n37",
    "diversity",
    "At f_{c} = 2.3 GHz, the minimum spacing for independent fading is about",
    ["6.5 cm", "13 cm", "3.25 cm", "26 cm"],
    0,
    "λ ≈ 13 cm, so λ/2 ≈ 6.5 cm."
  ),
  n(
    "n38",
    "diversity",
    "Which combining scheme needs only the phase of each branch, not its amplitude?",
    ["MRC", "EGC", "ZF", "Alamouti"],
    1,
    "Equal gain combining co-phases the branches and weights them equally."
  ),

  // ------------------------------------------------------------- Channel (8)
  n(
    "n39",
    "channel",
    "A channel with delay spread τ = 2 μs has a coherence bandwidth of approximately",
    ["200 kHz", "500 kHz", "1 MHz", "2 MHz"],
    1,
    "B_c ≈ 1/τ = 1/(2×10^{−6}) = 500 kHz."
  ),
  n(
    "n40",
    "channel",
    "The RMS delay spread weights each path delay by",
    ["Path power", "Path delay", "Path phase", "Antenna gain"],
    0,
    "The mean and RMS delays use the path powers g_i as weights."
  ),
  n(
    "n41",
    "channel",
    "Inter-symbol interference occurs when",
    ["τ < T", "τ = T", "τ > T", "B_s < B_c"],
    2,
    "If the delay spread exceeds the symbol time, a delayed symbol overlaps the next one."
  ),
  n(
    "n42",
    "channel",
    "Flat fading is observed when",
    ["B_s < B_c", "B_s > B_c", "B_s = 2B_c", "B_s = 0"],
    0,
    "When the signal bandwidth fits inside the coherence bandwidth, the channel is flat."
  ),
  n(
    "n43",
    "channel",
    "The Doppler shift is given by",
    [
      "F_{d} = (v/c) f_{c}",
      "F_{d} = (v sinθ/c) f_{c}",
      "F_{d} = (c cosθ/v) f_{c}",
      "F_{d} = (v cosθ/c) f_{c}",
    ],
    3,
    "Only the velocity component along the path matters, giving F_d = (v cosθ/c)f_c."
  ),
  n(
    "n44",
    "channel",
    "The coherence time of a mobile channel in terms of Doppler shift is",
    ["T_{c} = 1/F_{d}", "T_{c} = 1/(2F_{d})", "T_{c} = 1/(4F_{d})", "T_{c} = 4F_{d}"],
    2,
    "The phase of e^{j2πF_dt} changes substantially after 1/(4F_d)."
  ),
  n(
    "n45",
    "channel",
    "As the speed of a mobile increases, its channel coherence time",
    ["Increases", "Decreases", "Stays unchanged", "Becomes infinite"],
    1,
    "Higher speed means larger Doppler shift, so the channel decorrelates faster."
  ),
  n(
    "n46",
    "channel",
    "A typical outdoor delay spread is about",
    ["0.2 μs", "2 μs", "20 μs", "200 μs"],
    1,
    "The notes quote 1–3 μs outdoors, typically about 2 μs."
  ),

  // ---------------------------------------------------------------- CDMA (8)
  n(
    "n47",
    "cdma",
    "After correlation with the spreading code, the processing gain N",
    [
      "Reduces the signal power by N",
      "Reduces the noise power by N",
      "Leaves signal and noise unchanged",
      "Increases the noise power by N",
    ],
    1,
    "Correlation averages N noise samples, reducing their power by a factor N while the signal adds coherently."
  ),
  n(
    "n48",
    "cdma",
    "The SNR after despreading a single-user CDMA signal is",
    ["|h|²P/σ²", "N|h|²P/σ²", "N²|h|²P/σ²", "|h|²P/(Nσ²)"],
    1,
    "Spreading gain N multiplies the plain SNR: SNR_CDMA = N|h|²P/σ²."
  ),
  n(
    "n49",
    "cdma",
    "The dot product of two orthogonal spreading codes is",
    ["0", "1", "N", "−1"],
    0,
    "Orthogonality means the inner product is zero, so users do not interfere."
  ),
  n(
    "n50",
    "cdma",
    "The near-far problem in CDMA is cured by",
    ["Beamforming", "Higher-order modulation", "Power control", "Longer spreading codes"],
    2,
    "The base station commands each user so that all signals arrive with similar power."
  ),
  n(
    "n51",
    "cdma",
    "A maximal-length LFSR with 4 delay registers produces a PN sequence of length",
    ["4", "8", "15", "16"],
    2,
    "A maximal LFSR cycles through 2⁴ − 1 = 15 non-zero states."
  ),
  n(
    "n52",
    "cdma",
    "The balance property of a PN sequence says that",
    [
      "There is one more −1 chip than +1 chips",
      "There is one more +1 chip than −1 chips",
      "The counts of +1 and −1 are equal",
      "All chips are −1",
    ],
    0,
    "A maximal PN sequence has 2^{D−1} chips of one sign and 2^{D−1} − 1 of the other."
  ),
  n(
    "n53",
    "cdma",
    "A PN sequence of length 15 has how many runs of length 1?",
    ["2", "4", "8", "15"],
    1,
    "Runs of length 1 are half of the total runs; the sequence has 8 runs, so 4 are length 1."
  ),
  n(
    "n54",
    "cdma",
    "The Rake receiver combines its multipath fingers using",
    ["Zero forcing", "LMMSE", "Thresholding", "Maximal ratio combining"],
    3,
    "Rake correlates each tap and combines them with MRC weights."
  ),

  // ---------------------------------------------------------------- MIMO (7)
  n(
    "n55",
    "mimo",
    "How many channel coefficients does a 3×2 MIMO channel have?",
    ["2", "6", "8", "9"],
    1,
    "An r×t channel matrix has r·t coefficients: 3×2 = 6."
  ),
  n(
    "n56",
    "mimo",
    "For iid noise of variance σ² at r receive antennas, the noise covariance matrix is",
    ["σ I_{r×r}", "σ² I_{t×t}", "σ² I_{r×r}", "σ² H"],
    2,
    "E{wwᴴ} = σ² I over the r receive branches."
  ),
  n(
    "n57",
    "mimo",
    "A zero-forcing receiver for an r×t MIMO channel requires",
    ["r < t", "r ≥ t", "r = 1", "t = 1"],
    1,
    "At least as many receive antennas as transmit streams are needed to invert the channel."
  ),
  n(
    "n58",
    "mimo",
    "The diversity order of a zero-forcing MIMO receiver with r receive and t transmit antennas is",
    ["r", "t", "r − t + 1", "r + t"],
    2,
    "ZF behaves like MRC with L = r − t + 1 effective branches."
  ),
  n(
    "n59",
    "mimo",
    "A 4×2 MIMO system with a zero-forcing receiver has diversity order",
    ["1", "3", "4", "6"],
    1,
    "L = r − t + 1 = 4 − 2 + 1 = 3."
  ),
  n(
    "n60",
    "mimo",
    "In a 5×3 MIMO system, the transmit vector has size",
    ["3", "5", "8", "15"],
    0,
    "The transmit vector has one entry per transmit antenna, so its size is 3."
  ),
  n(
    "n61",
    "mimo",
    "For a 2×2 MIMO channel with an invertible matrix H, the zero-forcing estimate is",
    ["(H^{H}H)^{−1}H^{H}y", "H^{H}y", "(HH^{H})^{−1}y", "H^{−1}y"],
    3,
    "When H is square and invertible, the pseudo-inverse reduces to H⁻¹."
  ),

  // ----------------------------------------------------------------- SVD (8)
  n(
    "n62",
    "svd",
    "In the SVD H = UΣV^{H}, the singular values on the diagonal of Σ are",
    ["Non-negative and in decreasing order", "Negative and increasing", "All equal to one", "Arbitrary complex numbers"],
    0,
    "Singular values are non-negative and conventionally sorted from largest to smallest."
  ),
  n(
    "n63",
    "svd",
    "For the matrix U in an SVD, U^{H}U equals",
    ["I", "0", "Σ", "V"],
    0,
    "U has orthonormal columns, so UᴴU = I."
  ),
  n(
    "n64",
    "svd",
    "Applied to a MIMO channel, the SVD decomposes it into",
    ["Parallel independent channels", "One frequency-selective channel", "A single-antenna link", "A CDMA code"],
    0,
    "With precoding V and receive processing Uᴴ, the MIMO channel becomes parallel scalar channels."
  ),
  n(
    "n65",
    "svd",
    "After receiving y = UΣV^{H}x + w, multiplying by which matrix decouples the streams?",
    ["V", "U", "Σ", "U^{H}"],
    3,
    "Multiplying by Uᴴ removes the left unitary factor and leaves ΣVᴴx + noise."
  ),
  n(
    "n66",
    "svd",
    "Water-filling power allocation gives the most power to",
    ["The strongest channel", "The weakest channel", "All channels equally", "Only the weakest channel"],
    0,
    "Strong modes have a lower noise floor and receive more power."
  ),
  n(
    "n67",
    "svd",
    "For the same channel and total power, the Alamouti output SNR per symbol compared with MRC is",
    ["The same", "Double", "Half", "One quarter"],
    2,
    "Alamouti shares the total power over two symbol times, costing 3 dB versus MRC."
  ),
  n(
    "n68",
    "svd",
    "Transmit beamforming requires",
    ["Channel state information at the transmitter", "CSI at the receiver only", "No CSI at all", "A longer cyclic prefix"],
    0,
    "The transmitter must know h to weight each antenna by h_i*/‖h‖."
  ),
  n(
    "n69",
    "svd",
    "A 1×2 Alamouti system with two transmit antennas achieves diversity order",
    ["2", "1", "4", "0"],
    0,
    "The two orthogonal paths give second-order diversity without CSI at the transmitter."
  ),

  // ---------------------------------------------------------------- OFDM (6)
  n(
    "n70",
    "ofdm",
    "In OFDM with total bandwidth B and N subcarriers, the subcarrier spacing is",
    ["N/B", "B/N", "B·N", "1/(B·N)"],
    1,
    "The band is divided into N equal subbands, each B/N wide."
  ),
  n(
    "n71",
    "ofdm",
    "Without a cyclic prefix, the OFDM symbol time in a system with bandwidth B and N subcarriers is",
    ["B/N", "1/B", "N/B", "N·B"],
    2,
    "Each subcarrier carries a symbol of duration N/B."
  ),
  n(
    "n72",
    "ofdm",
    "The cyclic prefix is created by",
    [
      "Copying the first L samples to the end",
      "Copying the last L samples to the front",
      "Appending L zero samples",
      "Repeating the whole symbol twice",
    ],
    1,
    "The last L samples are prepended, turning linear convolution into circular convolution."
  ),
  n(
    "n73",
    "ofdm",
    "To remove inter-block interference, the cyclic prefix length must be",
    ["Equal to N", "At least N/2", "Shorter than one sample", "At least the channel length L"],
    3,
    "A CP covering all channel taps absorbs the delay spread before the useful samples."
  ),
  n(
    "n74",
    "ofdm",
    "After the receiver FFT, each subcarrier obeys",
    ["Y(k) = H(k)X(k)", "Y(k) = H(k) + X(k)", "Y(k) = X(k)/H(k)", "Y(k) = H(k)X²(k)"],
    0,
    "Circular convolution becomes multiplication in frequency, so each subcarrier sees flat gain H(k)."
  ),
  n(
    "n75",
    "ofdm",
    "An OFDM system with B = 10 MHz and N = 1000 subcarriers has a subcarrier spacing of",
    ["1 kHz", "5 kHz", "10 kHz", "100 kHz"],
    2,
    "10 MHz / 1000 = 10 kHz per subcarrier."
  ),
];

export default NEW_QUESTIONS;
