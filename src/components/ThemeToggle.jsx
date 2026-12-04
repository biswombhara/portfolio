import React from 'react';

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to daylight mode (sunrise)" : "Switch to dark mode (moonrise)"}
      title={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
    >
      <div className={`theme-sky ${isDark ? 'night' : 'day'}`}>
        {/* Subtle Stars in Night Sky */}
        <svg
          className="theme-stars"
          viewBox="0 0 84 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="16" cy="11" r="1.2" fill="#FFFFFF" className="star-twinkle-1" />
          <circle cx="32" cy="7" r="1" fill="#E2E8F0" className="star-twinkle-2" />
          <circle cx="48" cy="13" r="1.5" fill="#FFFFFF" className="star-twinkle-3" />
          <circle cx="24" cy="20" r="0.8" fill="#CBD5E1" className="star-twinkle-1" />
          <circle cx="62" cy="9" r="1.2" fill="#FFFFFF" className="star-twinkle-2" />
          <circle cx="40" cy="22" r="0.9" fill="#94A3B8" className="star-twinkle-3" />
        </svg>

        {/* The Sun: Rises in day, sets below horizon in night */}
        <div className="celestial-sun" aria-hidden="true" />

        {/* The Moon: Rises in night, sets below horizon in day */}
        <div className="celestial-moon" aria-hidden="true">
          <span className="moon-crater moon-crater-1" />
          <span className="moon-crater moon-crater-2" />
          <span className="moon-crater moon-crater-3" />
        </div>

        {/* Horizon Silhouette */}
        <svg
          className="theme-horizon"
          viewBox="0 0 84 16"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            className="theme-horizon-path"
            d="M0 16 C 25 7, 55 12, 84 6 L 84 16 Z"
          />
        </svg>
      </div>
    </button>
  );
}
