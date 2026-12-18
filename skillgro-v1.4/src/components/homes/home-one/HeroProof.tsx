import type React from "react";
import { GOOGLE_RATING } from "@/config/google-rating";
import "./hero-proof.css";

const POINTS = ["Paid Internship", "Placement Support", "Global Certificates"];

/** Small card on the hero photo: three proof points, plus the Google rating once it is set. */
const HeroProof = () => {
  const { rating, url } = GOOGLE_RATING;

  return (
    <div className="hero-proof">
      <ul className="hero-proof__list">
        {POINTS.map((point) => (
          <li key={point}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="10" />
              <path d="M5.8 10.4l2.7 2.7 5.7-5.9" />
            </svg>
            {point}
          </li>
        ))}
      </ul>
      {rating !== null && (
        <a
          className="hero-proof__rating"
          href={url || undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Rated ${rating.toFixed(1)} out of 5 on Google`}
        >
          <span className="hero-proof__stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} viewBox="0 0 20 20" style={{ "--i": i } as React.CSSProperties}>
                <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
              </svg>
            ))}
          </span>
          <strong aria-hidden="true">{rating.toFixed(1)}</strong>
          <svg className="hero-proof__google" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#4285F4" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
            <path fill="#34A853" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#FBBC05" d="M12.7 28.1c-.4-1.3-.7-2.7-.7-4.1s.3-2.8.7-4.1l-6.4-5.2C4.8 17.6 4 20.7 4 24s.8 6.4 2.3 9.1l6.4-5z" />
            <path fill="#EA4335" d="M24 12c3.1 0 5.8 1.2 8 3l5.6-5.6C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7l6.6 5.1C14.7 15.1 19 12 24 12z" />
          </svg>
        </a>
      )}
    </div>
  );
};

export default HeroProof;
