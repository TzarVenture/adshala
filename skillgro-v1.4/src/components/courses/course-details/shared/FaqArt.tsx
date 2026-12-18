/** Animated line art for the FAQ section: a question bubble answered by a reply bubble. */
const FaqArt = () => (
   <svg className="faq-art" viewBox="0 0 360 320" aria-hidden="true" focusable="false">
      {/* soft ground and dots */}
      <path className="faq-art__line" d="M30 296h300" />
      <circle className="faq-art__dot" cx="52" cy="60" r="4" />
      <circle className="faq-art__dot" cx="318" cy="250" r="5" />
      <circle className="faq-art__dot faq-art__dot--green" cx="300" cy="44" r="3" />

      {/* question bubble */}
      <g className="faq-art__q">
         <path className="faq-art__bubble" d="M40 70h150a18 18 0 0 1 18 18v66a18 18 0 0 1-18 18h-96l-28 24v-24H40a18 18 0 0 1-18-18V88a18 18 0 0 1 18-18z" />
         <path className="faq-art__mark" d="M100 104c0-12 8-18 18-18s18 6 18 16c0 14-18 14-18 28" pathLength={1} />
         <circle className="faq-art__mark-dot" cx="118" cy="148" r="4" />
      </g>

      {/* answer bubble */}
      <g className="faq-art__a">
         <path className="faq-art__bubble faq-art__bubble--green" d="M170 168h132a18 18 0 0 1 18 18v56a18 18 0 0 1-18 18h-12v24l-28-24H170a18 18 0 0 1-18-18v-56a18 18 0 0 1 18-18z" />
         <path className="faq-art__check" d="M186 214l14 14 26-28" pathLength={1} />
         <path className="faq-art__text" d="M244 202h52M244 216h40M244 230h48" />
      </g>
   </svg>
);

export default FaqArt;
