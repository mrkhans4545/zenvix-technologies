import { Link } from "react-router-dom";
export default function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Zenvix Technologies home">
      <span className="brand-mark">
        <svg viewBox="0 0 42 42" aria-hidden="true">
          <path
            d="M8 10h26L15 32h19"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="9" r="3" fill="#65c9ff" />
        </svg>
      </span>
      <span>
        ZENVIX<span className="brand-sub">TECHNOLOGIES</span>
      </span>
    </Link>
  );
}
