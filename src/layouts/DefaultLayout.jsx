import { useCallback, useState } from "react";
import { Link, Outlet } from "react-router";
import { useSelector } from "react-redux";
import { CreatePostModal } from "@/components/post";
import { buttonVariants } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { SideBar } from "@/layouts/components/SideBar";
import RightSideBar from "@/layouts/components/RightSideBar";
import { MobileHeader, MobileBottomNav } from "@/layouts/components/mobile";
import { selectIsAuthenticated } from "@/store/slices/authSlice";

function DefaultLayout() {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const openCreateModal = useCallback(() => {
        if (!isAuthenticated) {
            toast.info("Please log in to create a thread.");
            return;
        }
        setIsCreateOpen(true);
    }, [isAuthenticated]);

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row md:justify-between md:gap-4 xl:gap-6">
            {/* Mobile Top Header (< md) */}
            <MobileHeader />

            {/* 1. Left Sidebar (md+: icon-only from md to xl, full at xl+) */}
            <aside className="hidden md:flex md:w-20 xl:w-64 shrink-0 sticky top-0 h-screen flex-col justify-between bg-sidebar text-sidebar-foreground border-r border-sidebar-border p-3 xl:p-4">
                <SideBar onOpenCreate={openCreateModal} />
            </aside>

            {/* Tablet Top-Right Log in Button (only when logged out, md to < lg) */}
            {!isAuthenticated && (
                <div className="hidden md:flex lg:hidden fixed top-3.5 right-4 z-20">
                    <Link
                        to="/login"
                        className={cn(
                            buttonVariants(),
                            "h-9 px-4 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                    >
                        Log in
                    </Link>
                </div>
            )}

            {/* 2. Main Content */}
            <main className="flex-1 min-w-0 flex justify-center md:px-4 pb-14 md:pb-0">
                <div className="w-full max-w-160">
                    <Outlet context={{ openCreateModal }} />
                </div>
            </main>

            {/* 3. Right Sidebar (lg+) */}
            <aside className="hidden lg:flex w-80 shrink-0 sticky top-0 h-screen flex-col bg-background text-foreground p-4 pt-14">
                <RightSideBar />
            </aside>

            {/* Mobile Bottom Navigation (< md) */}
            <MobileBottomNav onOpenCreate={openCreateModal} />

            {/* Global Create New Thread Modal */}
            {isAuthenticated && (
                <CreatePostModal
                    open={isCreateOpen}
                    onOpenChange={setIsCreateOpen}
                />
            )}
        </div>
    );
}

export default DefaultLayout;
