import { QR_MATRIX } from "@/constants/auth";

function FinderCorner({ x, y }) {
    return (
        <g transform={`translate(${x}, ${y})`}>
            <rect
                x="0.35"
                y="0.35"
                width="6.3"
                height="6.3"
                rx="1.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
            />
            <rect
                x="1.85"
                y="1.85"
                width="3.3"
                height="3.3"
                rx="0.7"
                fill="currentColor"
            />
        </g>
    );
}

function isInFinderZone(r, c) {
    const topLeft = r <= 6 && c <= 6;
    const topRight = r <= 6 && c >= 14;
    const bottomLeft = r >= 14 && c <= 6;
    return topLeft || topRight || bottomLeft;
}

function AuthQrCode() {
    return (
        <div className="hidden md:flex fixed bottom-6 right-6 lg:bottom-8 lg:right-8 z-20 flex-col items-center gap-2 select-none">
            <span className="text-xs text-muted-foreground">
                Scan to get the app
            </span>

            <div className="bg-card text-foreground border border-border rounded-2xl p-3.5 shadow-md transition-transform duration-200 hover:scale-105">
                <svg
                    viewBox="0 0 21 21"
                    className="size-28 lg:size-32"
                    role="img"
                    aria-label="QR code to download the Threads app"
                >
                    <FinderCorner x={0} y={0} />
                    <FinderCorner x={14} y={0} />
                    <FinderCorner x={0} y={14} />

                    {QR_MATRIX.map((row, r) =>
                        row.split("").map((cell, c) => {
                            if (cell !== "1" || isInFinderZone(r, c)) {
                                return null;
                            }
                            return (
                                <circle
                                    key={`${r}-${c}`}
                                    cx={c + 0.5}
                                    cy={r + 0.5}
                                    r={0.42}
                                    fill="currentColor"
                                />
                            );
                        })
                    )}
                </svg>
            </div>
        </div>
    );
}

export default AuthQrCode;
