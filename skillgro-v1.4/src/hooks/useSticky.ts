'use client'
import { useEffect, useRef, useState } from "react";

interface StickyState {
    /** Past the top of the page: the header is fixed to the top. */
    sticky: boolean;
    /** Scrolling down while sticky: the header slides out of view until the user scrolls up. */
    hidden: boolean;
}

const STICKY_AFTER = 200;
/** Ignore tiny scroll jitters (trackpads, momentum) so the header doesn't flicker. */
const MIN_DELTA = 6;

const useSticky = (): StickyState => {
    const [sticky, setSticky] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lastY = useRef(0);

    useEffect(() => {
        const onScroll = (): void => {
            const y = window.scrollY;
            setSticky(y > STICKY_AFTER);
            const delta = y - lastY.current;
            if (Math.abs(delta) < MIN_DELTA) return;
            setHidden(y > STICKY_AFTER && delta > 0);
            lastY.current = y;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return (): void => window.removeEventListener("scroll", onScroll);
    }, []);

    return { sticky, hidden };
}

export default useSticky
