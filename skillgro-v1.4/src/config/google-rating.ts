// Google Business rating shown in the homepage hero.
// Update these when the Google listing changes. Set rating to null to hide the badge.
export const GOOGLE_RATING: {
  /** Star rating as shown on Google, e.g. 4.8 */
  rating: number | null;
  /** Number of Google reviews, e.g. 120 */
  reviews: number | null;
  /** Link to the Google reviews page (Google Maps listing). */
  url: string;
} = {
  // Checked on Google Maps, 18 Dec 2026: 5.0 stars, 10 reviews.
  rating: 5.0,
  reviews: 10,
  url: "https://maps.google.com/?cid=2432413812093398954",
};
