import {useCallback, useEffect, useRef, useState} from "react";
import {PAGE_SIZE} from "../services/goalsZone.service";

// One page of a list: its items, plus whatever else the endpoint returns (the team, on a team page).
export interface Page<T, Extra> {
    items: T[];
    extra?: Extra;
}

/**
 * An infinitely scrolled list. Pages are loaded one after the other; a page that fails keeps
 * everything loaded so far, and `retry` asks for it again.
 *
 * `fetchPage` must be stable for a given list (wrap it in useCallback): a new one starts the
 * list over, which is what a new team slug needs.
 */
const usePaginatedList = <T, Extra = undefined>(
    fetchPage: (offset: number, signal: AbortSignal) => Promise<Page<T, Extra>>,
) => {
    const [items, setItems] = useState<T[]>([]);
    const [extra, setExtra] = useState<Extra | undefined>(undefined);
    const [offset, setOffset] = useState(0);
    const [attempt, setAttempt] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [hasNextPage, setHasNextPage] = useState(false);

    // A new list (new fetchPage) starts from scratch.
    const [currentFetch, setCurrentFetch] = useState(() => fetchPage);
    if (currentFetch !== fetchPage) {
        setCurrentFetch(() => fetchPage);
        setItems([]);
        setExtra(undefined);
        setOffset(0);
        setHasNextPage(false);
    }

    useEffect(() => {
        setIsLoading(true);
        setError(null);
        const controller = new AbortController();
        currentFetch(offset, controller.signal)
            .then(page => {
                setItems(prev => (offset === 0 ? page.items : [...prev, ...page.items]));
                if (page.extra !== undefined) setExtra(page.extra);
                setHasNextPage(page.items.length === PAGE_SIZE);
                setIsLoading(false);
            })
            .catch(e => {
                if (controller.signal.aborted) return; // unmounted, or the list started over
                setIsLoading(false);
                setError(e instanceof Error ? e.message : String(e));
            });
        return () => controller.abort();
    }, [currentFetch, offset, attempt]);

    const loadMore = useCallback(() => {
        if (!isLoading && !error && hasNextPage) setOffset(prev => prev + PAGE_SIZE);
    }, [isLoading, error, hasNextPage]);

    const retry = useCallback(() => setAttempt(prev => prev + 1), []);

    return {items, extra, isLoading, error, hasNextPage, loadMore, retry};
};

/** A ref callback for the element that, once scrolled into view, loads the next page. */
export const useInfiniteScroll = (loadMore: () => void) => {
    const observer = useRef<IntersectionObserver | null>(null);

    // Stop observing when the list goes away.
    useEffect(() => () => observer.current?.disconnect(), []);

    return useCallback((element: HTMLElement | null) => {
        observer.current?.disconnect();
        if (!element) return;
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) loadMore();
        });
        observer.current.observe(element);
    }, [loadMore]);
};

export default usePaginatedList;
