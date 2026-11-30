// Topic and week metadata shared by the whole app.

export const TOPICS = [
  {
    id: "systems",
    name: "Systems, Standards & Modulation",
    short: "Systems",
    blurb: "Generations, data rates, multiple access and modulation basics.",
    color: "#4f46e5",
  },
  {
    id: "random",
    name: "Random Variables & Gaussian Processes",
    short: "Random Variables",
    blurb: "PDFs, CDFs, Gaussian processes, Rayleigh statistics and the Q-function.",
    color: "#7c3aed",
  },
  {
    id: "fading",
    name: "Rayleigh Fading & Deep Fade",
    short: "Fading",
    blurb: "Channel coefficients, amplitude/phase distributions and deep-fade events.",
    color: "#db2777",
  },
  {
    id: "ber",
    name: "BER over AWGN & Fading",
    short: "BER",
    blurb: "BPSK error rates, the Q-function and the cost of fading.",
    color: "#ea580c",
  },
  {
    id: "diversity",
    name: "Diversity & Combining",
    short: "Diversity",
    blurb: "MRC, EGC, antenna spacing, diversity order and BER slopes.",
    color: "#ca8a04",
  },
  {
    id: "channel",
    name: "Delay Spread, Coherence & Doppler",
    short: "Channel",
    blurb: "ISI, coherence bandwidth/time, Doppler shift and channel selectivity.",
    color: "#16a34a",
  },
  {
    id: "cdma",
    name: "CDMA, Spreading & PN Sequences",
    short: "CDMA",
    blurb: "Spreading gain, orthogonal codes, LFSRs, multiuser interference and Rake.",
    color: "#0d9488",
  },
  {
    id: "mimo",
    name: "MIMO & Zero-Forcing",
    short: "MIMO",
    blurb: "Channel matrices, ZF receivers, pseudo-inverses and MIMO BER.",
    color: "#0284c7",
  },
  {
    id: "svd",
    name: "SVD, Beamforming & Alamouti",
    short: "SVD & Alamouti",
    blurb: "Parallel channels, water filling, transmit beamforming and space-time codes.",
    color: "#2563eb",
  },
  {
    id: "ofdm",
    name: "OFDM",
    short: "OFDM",
    blurb: "Subcarriers, IFFT/FFT, cyclic prefix and per-subcarrier equalization.",
    color: "#9333ea",
  },
];

export const WEEKS = [
  { week: 0, title: "Foundations & Systems", blurb: "Wireless generations, standards, random variables and modulation." },
  { week: 1, title: "Standards & Fading Basics", blurb: "3G/4G data rates and the Rayleigh fading model." },
  { week: 2, title: "BER & Deep Fade", blurb: "BPSK over AWGN and Rayleigh channels, Q-function, diversity order." },
  { week: 3, title: "Diversity & Combining", blurb: "MRC, EGC, antenna spacing and high-SNR BER." },
  { week: 4, title: "Channel Selectivity", blurb: "Delay spread, coherence bandwidth, Doppler and time selectivity." },
  { week: 5, title: "CDMA & PN Sequences", blurb: "Spreading, LFSRs, SINR, coherence time and Rake receivers." },
  { week: 6, title: "MIMO & Zero-Forcing", blurb: "MIMO dimensions, noise covariance and the ZF receiver." },
  { week: 7, title: "SVD, Beamforming & Alamouti", blurb: "Singular values, water filling, beamforming and OSTBCs." },
  { week: 8, title: "OFDM", blurb: "IFFT/FFT, cyclic prefix, subcarrier coefficients and symbol time." },
];

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((topic) => [topic.id, topic]));
export const WEEK_BY_NUMBER = Object.fromEntries(WEEKS.map((week) => [week.week, week]));
