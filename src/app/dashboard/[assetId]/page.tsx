"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePriceHistory } from "@/hooks/use-price-history";
import { useQuotes } from "@/hooks/use-quotes";
import { useFavorites } from "@/hooks/use-favorites";
import { PriceChart } from "@/components/price-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
    ArrowLeft,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    BarChart3,
    Activity,
    Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TIME_RANGES = [
    { label: "7G", days: 7 },
    { label: "30G", days: 30 },
    { label: "90G", days: 90 },
    { label: "180G", days: 180 },
    { label: "1Y", days: 365 },
];

export default function AssetDetailPage() {
    const params = useParams();
    const router = useRouter();
    const assetId = decodeURIComponent(params.assetId as string);
    const [selectedDays, setSelectedDays] = useState(30);
    const { isFavorite, toggleFavorite } = useFavorites();

    const { data: quotes, isLoading: quotesLoading } = useQuotes([assetId]);
    const {
        data: historyData,
        isLoading: historyLoading,
        isError: historyError,
    } = usePriceHistory(assetId, selectedDays);

    const quote = quotes?.[assetId];

    const stats = useMemo(() => {
        if (!historyData?.data?.length) return null;
        const prices = historyData.data.map((d) => d.price);
        const first = prices[0];
        const last = prices[prices.length - 1];
        const change = last - first;
        const changePercent = (change / first) * 100;
        const highest = Math.max(...prices);
        const lowest = Math.min(...prices);
        const avg =
            prices.reduce((sum, p) => sum + p, 0) / prices.length;
        return { first, last, change, changePercent, highest, lowest, avg };
    }, [historyData]);

    const isPositive = stats ? stats.changePercent >= 0 : true;

    const assetName = useMemo(() => {
        const nameMap: Record<string, string> = {
            "BTC-TRY": "Bitcoin",
            "ETH-TRY": "Ethereum",
            "USDT-TRY": "Tether",
            "USD-TRY": "Amerikan Doları",
            "EUR-TRY": "Euro",
            "GBP-TRY": "İngiliz Sterlini",
            "XAU-TRY": "Altın (Ons)",
            "XAG-TRY": "Gümüş (Ons)",
            "XPT-TRY": "Platin (Ons)",
            "JPY-TRY": "Japon Yeni",
            "CHF-TRY": "İsviçre Frangı",
            "CAD-TRY": "Kanada Doları",
            "AUD-TRY": "Avustralya Doları",
        };
        return nameMap[assetId] || assetId.split("-")[0];
    }, [assetId]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.back()}
                    className="shrink-0"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                            {assetName}
                        </h1>
                        <Badge variant="outline" className="text-sm">
                            {assetId}
                        </Badge>
                    </div>
                    {quote && (
                        <div className="flex items-center gap-3 mt-1">
                            <span className="text-3xl md:text-4xl font-bold font-mono">
                                {quote.price.toLocaleString("tr-TR", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 4,
                                })}
                            </span>
                            <span className="text-lg text-muted-foreground">
                                TRY
                            </span>
                            {quote.change24h != null && (
                                <Badge
                                    className={cn(
                                        "text-sm px-2 py-0.5",
                                        quote.change24h >= 0
                                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                                            : "bg-red-500/10 text-red-500 border-red-500/20"
                                    )}
                                    variant="outline"
                                >
                                    {quote.change24h >= 0 ? (
                                        <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
                                    ) : (
                                        <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
                                    )}
                                    {quote.change24h >= 0 ? "+" : ""}
                                    {quote.change24h.toFixed(2)}%
                                </Badge>
                            )}
                        </div>
                    )}
                    {quotesLoading && (
                        <Skeleton className="h-10 w-48 mt-1" />
                    )}
                </div>
                {/* Favori butonu */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleFavorite(assetId)}
                    className="shrink-0"
                >
                    <Star className={cn(
                        "h-5 w-5 transition-colors",
                        isFavorite(assetId)
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-muted-foreground"
                    )} />
                </Button>
            </div>

            {/* Chart Card */}
            <Card className="overflow-hidden border-0 shadow-lg bg-card/50 backdrop-blur">
                <CardHeader className="pb-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <BarChart3 className="h-5 w-5 text-primary" />
                            Fiyat Grafiği
                        </CardTitle>
                        <div className="flex items-center gap-1 p-1 bg-muted/50 rounded-lg">
                            {TIME_RANGES.map((range) => (
                                <Button
                                    key={range.days}
                                    variant={
                                        selectedDays === range.days
                                            ? "default"
                                            : "ghost"
                                    }
                                    size="sm"
                                    className={cn(
                                        "text-xs h-8 px-3 transition-all",
                                        selectedDays === range.days
                                            ? "shadow-sm"
                                            : "hover:bg-muted"
                                    )}
                                    onClick={() =>
                                        setSelectedDays(range.days)
                                    }
                                >
                                    {range.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="pt-4 px-2 md:px-6">
                    {historyLoading ? (
                        <div className="h-[350px] flex items-center justify-center">
                            <div className="flex flex-col items-center gap-3">
                                <div className="relative">
                                    <div className="h-10 w-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
                                </div>
                                <span className="text-sm text-muted-foreground">
                                    Veriler yükleniyor...
                                </span>
                            </div>
                        </div>
                    ) : historyError ? (
                        <div className="h-[350px] flex items-center justify-center">
                            <p className="text-muted-foreground">
                                Grafik verileri yüklenemedi.
                            </p>
                        </div>
                    ) : historyData?.data ? (
                        <PriceChart
                            data={historyData.data}
                            assetId={assetId}
                            isPositive={isPositive}
                        />
                    ) : null}
                </CardContent>
            </Card>

            {/* Stats Cards */}
            {stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="border-0 shadow-md bg-card/50 backdrop-blur">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-2 mb-2">
                                <div
                                    className={cn(
                                        "p-1.5 rounded-md",
                                        isPositive
                                            ? "bg-green-500/10"
                                            : "bg-red-500/10"
                                    )}
                                >
                                    {isPositive ? (
                                        <TrendingUp className="h-4 w-4 text-green-500" />
                                    ) : (
                                        <TrendingDown className="h-4 w-4 text-red-500" />
                                    )}
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">
                                    {selectedDays} Günlük Değişim
                                </span>
                            </div>
                            <p
                                className={cn(
                                    "text-xl font-bold font-mono",
                                    isPositive
                                        ? "text-green-500"
                                        : "text-red-500"
                                )}
                            >
                                {isPositive ? "+" : ""}
                                {stats.changePercent.toFixed(2)}%
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 font-mono">
                                {isPositive ? "+" : ""}
                                {stats.change.toLocaleString("tr-TR", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}{" "}
                                TRY
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-md bg-card/50 backdrop-blur">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="p-1.5 rounded-md bg-blue-500/10">
                                    <ArrowUpRight className="h-4 w-4 text-blue-500" />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">
                                    En Yüksek
                                </span>
                            </div>
                            <p className="text-xl font-bold font-mono">
                                {stats.highest.toLocaleString("tr-TR", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 4,
                                })}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                TRY
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-md bg-card/50 backdrop-blur">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="p-1.5 rounded-md bg-orange-500/10">
                                    <ArrowDownRight className="h-4 w-4 text-orange-500" />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">
                                    En Düşük
                                </span>
                            </div>
                            <p className="text-xl font-bold font-mono">
                                {stats.lowest.toLocaleString("tr-TR", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 4,
                                })}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                TRY
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-md bg-card/50 backdrop-blur">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="p-1.5 rounded-md bg-purple-500/10">
                                    <Activity className="h-4 w-4 text-purple-500" />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">
                                    Ortalama
                                </span>
                            </div>
                            <p className="text-xl font-bold font-mono">
                                {stats.avg.toLocaleString("tr-TR", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 4,
                                })}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                TRY
                            </p>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* İstatistik Detay */}
            {stats && (
                <Card className="border-0 shadow-md bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Clock className="h-5 w-5 text-primary" />
                            Dönem Özeti
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                <span className="text-sm text-muted-foreground">
                                    Dönem Başı Fiyat
                                </span>
                                <span className="font-mono font-medium">
                                    {stats.first.toLocaleString("tr-TR", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 4,
                                    })}{" "}
                                    TRY
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                <span className="text-sm text-muted-foreground">
                                    Şu Anki Fiyat
                                </span>
                                <span className="font-mono font-medium">
                                    {stats.last.toLocaleString("tr-TR", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 4,
                                    })}{" "}
                                    TRY
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                <span className="text-sm text-muted-foreground">
                                    Fiyat Aralığı
                                </span>
                                <span className="font-mono font-medium">
                                    {(stats.highest - stats.lowest).toLocaleString(
                                        "tr-TR",
                                        {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }
                                    )}{" "}
                                    TRY
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
