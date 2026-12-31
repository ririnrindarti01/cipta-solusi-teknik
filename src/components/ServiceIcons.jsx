export function ServiceIcons({ iconKey }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (iconKey === "tvConsole") {
    return (
      <div className="service-icons" aria-hidden="true">
        <svg {...common}>
          <rect x="3" y="5" width="16" height="12" rx="2" />
          <path d="M8 21h6M11 17v4" />
        </svg>
        <svg {...common}>
          <rect x="3" y="9" width="22" height="11" rx="5.5" />
          <path d="M8.5 14.5h3M10 13v3M18 14h.01M20.5 15.5h.01" />
        </svg>
      </div>
    );
  }

  if (iconKey === "kulkasMicrowave") {
    return (
      <div className="service-icons" aria-hidden="true">
        <svg {...common}>
          <rect x="5" y="3" width="10" height="22" rx="2" />
          <path d="M5 11h10M8 7v2M8 15v4" />
        </svg>
        <svg {...common}>
          <rect x="15" y="7" width="11" height="14" rx="2" />
          <path d="M18 11h4v6h-4zM24 12h.01M24 16h.01" />
        </svg>
      </div>
    );
  }

  if (iconKey === "acMesinCuci") {
    return (
      <div className="service-icons" aria-hidden="true">
        <svg {...common}>
          <rect x="2" y="5" width="14" height="8" rx="2" />
          <path d="M5 16.5c.8 1.2 1.6 1.2 2.4 0M10.5 16.5c.8 1.2 1.6 1.2 2.4 0" />
        </svg>
        <svg {...common}>
          <rect x="15" y="5" width="11" height="18" rx="2" />
          <circle cx="20.5" cy="15.5" r="3.8" />
          <path d="M18 8.5h5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="service-icons" aria-hidden="true">
      <svg {...common}>
        <path d="M4 12l11-4 3 5-11 4-3-5z" />
        <path d="M11 15.5V21H6" />
      </svg>
      <svg {...common}>
        <rect x="14" y="10" width="10" height="9" rx="2" />
        <path d="M16 19v3M22 19v3M14 14h-3M24 13h2.5" />
      </svg>
    </div>
  );
}