import "./emi-badge.css";

/** "EMI Available" pill shown next to every course fee (all courses offer EMI). */
const EmiBadge = ({ className = "" }: { className?: string }) => (
   <span className={`emi-badge ${className}`.trim()}>
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
         <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" />
         <path d="M1.5 6.5h13M4 10h3" />
      </svg>
      EMI Available
   </span>
);

export default EmiBadge;
