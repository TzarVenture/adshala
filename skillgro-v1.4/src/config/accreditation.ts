// Accreditation logos (MSME, Maharashtra DVET, Skill India, NSDC, ISO 21001, TSN).
// Hidden site-wide until Adshalaa's registrations are complete.
// Set to true to show every accreditation slot again; each slot already holds these logos.
export const SHOW_ACCREDITATIONS = false;

/** The six recognition logos, in display order. Files live in /public. */
export const ACCREDITATIONS = [
   { src: "/certificate1.png", alt: "MSME, Ministry of Micro, Small and Medium Enterprises, Government of India" },
   { src: "/certificate2.png", alt: "Directorate of Vocational Education and Training, Maharashtra" },
   { src: "/certificate3.png", alt: "Skill India" },
   { src: "/certificate4.png", alt: "NSDC, National Skill Development Corporation" },
   { src: "/certificate5.png", alt: "ISO 21001:2018 certified" },
   { src: "/certificate6.png", alt: "TSN Certification" },
] as const;
