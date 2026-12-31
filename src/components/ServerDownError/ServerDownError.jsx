import "./ServerDownError.css";

function ServerDownError({
  isModal = false,
  onRetry,
  onClose,
}) {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    if (onClose) onClose();
    window.location.assign("/");
  };

  const content = (
    <section
      className="hhs-server-down-card"
      role="alertdialog"
      aria-labelledby="hhs-server-down-title"
    >
      <div className="hhs-server-anim" aria-hidden="true">
        <div className="hhs-server-pulse-ring" />
        <svg
          className="hhs-server-svg"
          viewBox="0 0 180 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Floating Cloud */}
          <path
            className="hhs-cloud-float"
            d="M46 54C35 54 26 45 26 34C26 24 33.5 15.8 43.2 14.3C47.5 6.8 55.6 2 64.8 2C77.8 2 88.6 11.7 90.2 24.3C98.4 25.5 104.8 32.5 104.8 41C104.8 48.2 99 54 91.8 54H46Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="3"
          />
          {/* Animated Signal Waves */}
          <path
            className="hhs-wave-1"
            d="M118 28C124 34 124 44 118 50"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="hhs-wave-2"
            d="M128 21C138 31 138 47 128 57"
            stroke="#EF4444"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Server Rack */}
          <rect
            x="38"
            y="72"
            width="104"
            height="26"
            rx="7"
            fill="#0F172A"
          />
          <rect
            x="38"
            y="104"
            width="104"
            height="26"
            rx="7"
            fill="#1E293B"
          />
          {/* Blinking Server Status LEDs */}
          <circle className="hhs-led-blink-1" cx="54" cy="85" r="4" fill="#EF4444" />
          <circle className="hhs-led-blink-2" cx="68" cy="85" r="4" fill="#F59E0B" />
          <rect x="86" y="82" width="42" height="6" rx="3" fill="#334155" />

          <circle className="hhs-led-blink-2" cx="54" cy="117" r="4" fill="#38BDF8" />
          <circle className="hhs-led-blink-1" cx="68" cy="117" r="4" fill="#EF4444" />
          <rect x="86" y="114" width="42" height="6" rx="3" fill="#475569" />
        </svg>
      </div>

      <span className="hhs-server-badge">SERVER TEMPORARILY DOWN</span>
      <h1 id="hhs-server-down-title">
        Our servers are taking a quick breather
      </h1>
      <p>
        We&apos;re working to restore the connection right away. Please try again
        in a few seconds—your bookings and account details are completely safe.
      </p>

      <div className="hhs-server-actions">
        <button
          type="button"
          className="hhs-server-btn-primary"
          onClick={handleRetry}
        >
          Try Again
        </button>
        <button
          type="button"
          className="hhs-server-btn-secondary"
          onClick={handleGoHome}
        >
          Back to Home
        </button>
        {isModal && onClose && (
          <button
            type="button"
            className="hhs-server-btn-ghost"
            onClick={onClose}
          >
            Dismiss
          </button>
        )}
      </div>
    </section>
  );

  if (isModal) {
    return (
      <div className="hhs-server-modal-backdrop" role="presentation">
        {content}
      </div>
    );
  }

  return <main className="hhs-server-down-page">{content}</main>;
}

export default ServerDownError;
