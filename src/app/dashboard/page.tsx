"use client";

import { useState, useMemo } from "react";
import { AssetTable } from "@/components/asset-table";
import { KPICards } from "@/components/kpi-cards";
import { AssetTabs } from "@/components/asset-tabs";
import { useQuotes } from "@/hooks/use-quotes";
import { useFavorites } from "@/hooks/use-favorites";
import { AlertCircle, Search } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState<string>("ALL");
    const [search, setSearch] = useState("");

    const { data: quotes, isLoading, isError, error } = useQuotes();
    const { favorites, toggleFavorite } = useFavorites();

    const allAssets = useMemo(() => {
        if (!quotes) return [];

        return Object.keys(quotes).map(id => {
            const q = quotes[id];
            // Kaynak ve ID'ye göre tip belirle
            let type: string = 'FX';
            if (q.source === 'btcturk') type = 'CRYPTO';
            else if (['XAU', 'XAG', 'XPT'].includes(id.split('-')[0])) type = 'METAL';

            return {
                id,
                symbol: id,
                name: id.split('-')[0],
                type,
                source: q.source as any,
                price: q.price,
                change24h: q.change24h,
                timestamp: q.timestamp
            };
        }) as any;
    }, [quotes]);

    const filteredAssets = useMemo(() => {
        return allAssets.filter((a: any) => {
            const matchesTab =
                activeTab === "ALL" ||
                (activeTab === "FAV" && favorites.includes(a.id)) ||
                a.type === activeTab;
            const matchesSearch = a.id.toLowerCase().includes(search.toLowerCase());
            return matchesTab && matchesSearch;
        });
    }, [allAssets, activeTab, search, favorites]);

    const favoriteCount = useMemo(() => {
        return allAssets.filter((a: any) => favorites.includes(a.id)).length;
    }, [allAssets, favorites]);

    const lastUpdated = quotes ? Object.values(quotes)[0]?.timestamp : "";

    return (
        <div className="space-y-6 md:space-y-8">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Piyasa Paneli</h1>
                <p className="text-muted-foreground text-sm md:text-base">
                    Tüm kripto varlıklar ve döviz kurları için canlı takip.
                </p>
            </div>

            <KPICards assetCount={allAssets.length} lastUpdated={lastUpdated} />

            <div className="space-y-4">
                <div className="flex flex-col gap-4">
                    <AssetTabs
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        favoriteCount={favoriteCount}
                    />
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Varlık ara... (BTC, USD vb.)"
                            className="pl-9"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {isError && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Hata</AlertTitle>
                        <AlertDescription>
                            Canlı kurlar alınamadı. {error instanceof Error ? error.message : "Lütfen bağlantınızı kontrol edin."}
                        </AlertDescription>
                    </Alert>
                )}

                {activeTab === "FAV" && favoriteCount === 0 && !isLoading && (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="p-3 bg-muted rounded-full mb-3">
                            <Search className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground text-sm">
                            Henüz favori eklemediniz. Varlıkların yanındaki ⭐ simgesine tıklayarak favorilerinize ekleyebilirsiniz.
                        </p>
                    </div>
                )}

                <AssetTable
                    assets={filteredAssets}
                    isLoading={isLoading}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                />
            </div>
        </div>
    );
}
