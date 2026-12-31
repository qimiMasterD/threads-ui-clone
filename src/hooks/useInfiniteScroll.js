import { useEffect, useRef, useState } from "react";

/**
 * Reusable infinite-scroll hook powered by IntersectionObserver.
 * Attach the returned callback ref to a sentinel element at the end of a list;
 * `onLoadMore` is invoked whenever it enters the viewport while `hasMore` is
 * true and `isLoading` is false.
 */
export function useInfiniteScroll({
    onLoadMore,
    hasMore,
    isLoading = false,
    rootMargin = "240px",
    threshold = 0,
}) {
    const [sentinel, setSentinel] = useState(null);
    const onLoadMoreRef = useRef(onLoadMore);

    useEffect(() => {
        onLoadMoreRef.current = onLoadMore;
    }, [onLoadMore]);

    useEffect(() => {
        if (!sentinel || !hasMore || isLoading) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    onLoadMoreRef.current?.();
                }
            },
            { rootMargin, threshold }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [sentinel, hasMore, isLoading, rootMargin, threshold]);

    return setSentinel;
}

export default useInfiniteScroll;
