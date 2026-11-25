import { useSyncExternalStore } from "react";

/** Phones in portrait and landscape, and narrow tablets. Keep in sync with the CSS breakpoints. */
export const PHONE_QUERY = "(max-width: 768px)";

/** Subscribe to a CSS media query. Always false during server rendering. */
export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        (onChange) => {
            const mql = window.matchMedia(query);
            mql.addEventListener("change", onChange);
            return () => mql.removeEventListener("change", onChange);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
}

export const useIsPhone = () => useMediaQuery(PHONE_QUERY);
