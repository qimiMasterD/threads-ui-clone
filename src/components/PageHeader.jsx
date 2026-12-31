function PageHeader({ title, actions }) {
    return (
        <header className="hidden md:flex sticky top-0 z-10 bg-background/90 backdrop-blur-sm py-4 px-2 items-center justify-between gap-3">
            <h1 className="text-[15px] font-semibold text-foreground">{title}</h1>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
    );
}

export default PageHeader;
