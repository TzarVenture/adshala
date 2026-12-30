import { NEW_YEAR_BOOT } from "./newYearClock";
import { NEW_YEAR_CSS, display } from "./newYearStyles";
import { HappyText } from "./NewYearText";

/**
 * First frame of the overlay, server-rendered at the top of <body>. The boot script
 * shows it when an overlay is due; NewYearScene then takes over in the same place.
 */
export function NewYearCover() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: NEW_YEAR_CSS }} />
      <div id="ny-cover" className={`ny ${display.variable}`} data-nosnippet="">
        <div className="ny-water" />
        <div className="ny-cover__view ny--countdown">
          <div className="ny-text">
            <p className="ny-title">Welcoming the New Year</p>
            <p className="ny-year">2026</p>
            <p className="ny-soon">2027 is almost here</p>
            <p className="ny-left" id="ny-cover-left" suppressHydrationWarning>{"\u00a0"}</p>
          </div>
          <button type="button" className="ny-skip" id="ny-cover-skip">
            Skip
          </button>
        </div>
        <div className="ny-cover__view ny--happy">
          <div className="ny-text">
            <HappyText />
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: NEW_YEAR_BOOT }} />
    </>
  );
}
