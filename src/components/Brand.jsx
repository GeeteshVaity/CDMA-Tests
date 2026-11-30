export default function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
          <path
            d="M5 24v-5M11 24v-9M17 24V12M23 24v-7"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="27.5" cy="7.5" r="2.5" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-text">
        Wave<span>Quiz</span>
      </span>
    </div>
  );
}
