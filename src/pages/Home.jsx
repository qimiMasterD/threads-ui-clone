import { useOutletContext } from "react-router";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faEllipsis,
    faPlus,
    faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import PageHeader from "@/components/PageHeader";
import { PostCard, PostComposer, PostSkeleton } from "@/components/post";
import { Button } from "@/components/ui/button";
import { useFeed } from "@/hooks/post";
import {
    selectAuthInitializing,
    selectIsAuthenticated,
} from "@/store/slices/authSlice";

function Home() {
    const { openCreateModal } = useOutletContext() ?? {};
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const isInitializing = useSelector(selectAuthInitializing);

    const {
        posts,
        isLoading,
        isFetchingMore,
        error,
        hasNextPage,
        loadMoreRef,
        retry,
    } = useFeed({ isAuthenticated, isInitializing });

    const headerActions = isAuthenticated ? (
        <>
            <button
                type="button"
                title="Create"
                onClick={openCreateModal}
                className="size-7 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
                <FontAwesomeIcon icon={faPlus} className="text-xs" />
            </button>
            <button
                type="button"
                title="Feed options"
                className="size-7 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
                <FontAwesomeIcon icon={faEllipsis} className="text-xs" />
            </button>
        </>
    ) : null;

    return (
        <div className="flex flex-col">
            <PageHeader
                title={isAuthenticated ? "For you" : "Home"}
                actions={headerActions}
            />

            <section className="min-h-[calc(100vh-3.5rem)] bg-card text-card-foreground border-b-0 md:border md:border-b-0 border-border md:rounded-t-3xl overflow-hidden">
                {isAuthenticated && (
                    <PostComposer onOpenCreate={openCreateModal} />
                )}

                {isLoading ? (
                    <>
                        <PostSkeleton />
                        <PostSkeleton />
                        <PostSkeleton />
                    </>
                ) : error ? (
                    <div className="py-16 px-6 text-center flex flex-col items-center gap-3">
                        <p className="text-sm text-muted-foreground">{error}</p>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={retry}
                            className="rounded-xl px-4"
                        >
                            Try again
                        </Button>
                    </div>
                ) : posts.length === 0 ? (
                    <div className="py-16 px-6 text-center text-sm text-muted-foreground">
                        No posts in your feed yet.
                    </div>
                ) : (
                    <>
                        {posts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}

                        {hasNextPage && (
                            <div
                                ref={loadMoreRef}
                                className="py-6 flex items-center justify-center text-muted-foreground"
                            >
                                {isFetchingMore && (
                                    <FontAwesomeIcon
                                        icon={faSpinner}
                                        className="animate-spin text-base"
                                    />
                                )}
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}

export default Home;
