function PostSkeleton() {
    return (
        <div className="px-6 py-5 border-b border-border flex gap-3.5 animate-pulse">
            <div className="size-9 rounded-full bg-muted shrink-0" />
            <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                    <div className="h-3.5 w-28 rounded bg-muted" />
                    <div className="h-3 w-10 rounded bg-muted/70" />
                </div>
                <div className="space-y-2">
                    <div className="h-3.5 w-full rounded bg-muted" />
                    <div className="h-3.5 w-4/5 rounded bg-muted" />
                </div>
                <div className="h-44 w-full rounded-xl bg-muted/80" />
            </div>
        </div>
    );
}

export default PostSkeleton;
