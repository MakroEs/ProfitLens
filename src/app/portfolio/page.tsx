export default function PortfolioPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
            <div className="p-4 bg-muted rounded-full">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-muted-foreground"
                >
                    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4a3 3 0 0 0-3 3H4a2 2 0 0 0 0 4h15a1 1 0 0 0 1-1v-4" />
                    <path d="M11 13H7" />
                    <path d="M12 9H7" />
                </svg>
            </div>
            <h1 className="text-3xl font-bold">Portföy Takibi</h1>
            <p className="text-muted-foreground max-w-md">
                Bu özellik  yakında gelecek! Borsa hesaplarınızı bağlayabilecek ve toplam net değerinizi gerçek zamanlı olarak takip edebileceksiniz.
            </p>
        </div>
    );
}
