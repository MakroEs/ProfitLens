"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Combobox } from "@/components/ui/combobox";
import { calculateProfit } from "@/lib/calc";
import { useQuotes } from "@/hooks/use-quotes";
import { cn } from "@/lib/utils";
import { TrendingUp, DollarSign, Percent, Scale, Wallet } from "lucide-react";

export default function CalculatorPage() {
    const [selectedAssetId, setSelectedAssetId] = useState<string>("");
    const [amount, setAmount] = useState<string>("10000");
    const [buyPrice, setBuyPrice] = useState<string>("");
    const [targetPrice, setTargetPrice] = useState<string>("");
    const [fee, setFee] = useState<string>("0.1");

    const { data: quotes, isLoading } = useQuotes();

    // Tüm varlıkları combobox options formatına dönüştür
    const assetOptions = useMemo(() => {
        if (!quotes) return [];
        return Object.keys(quotes)
            .sort((a, b) => a.localeCompare(b))
            .map(id => ({
                value: id,
                label: id,
                sublabel: `${quotes[id].price.toLocaleString('tr-TR')} TRY`,
            }));
    }, [quotes]);

    // Varlık seçildiğinde fiyatları güncelle
    useEffect(() => {
        if (selectedAssetId && quotes?.[selectedAssetId]) {
            const currentPrice = quotes[selectedAssetId].price.toString();
            setBuyPrice(currentPrice);
            setTargetPrice((quotes[selectedAssetId].price * 1.1).toFixed(2));
        }
    }, [selectedAssetId, quotes]);

    const results = useMemo(() => {
        const a = parseFloat(amount) || 0;
        const b = parseFloat(buyPrice) || 0;
        const t = parseFloat(targetPrice) || 0;
        const f = parseFloat(fee) || 0;

        return calculateProfit(a, b, t, f);
    }, [amount, buyPrice, targetPrice, fee]);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Kâr Hesaplama</h1>
                <p className="text-muted-foreground text-sm md:text-base">
                    Yatırım senaryolarınızı simüle edin ve potansiyel net kazancınızı hesaplayın.
                </p>
            </div>

            <div className="grid gap-6 md:gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Yatırım Parametreleri</CardTitle>
                        <CardDescription>İşlem detaylarını aşağıya girin.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="asset">Varlık Seç (Opsiyonel Fiyat Doldurma)</Label>
                            <Combobox
                                options={assetOptions}
                                value={selectedAssetId}
                                onValueChange={setSelectedAssetId}
                                placeholder={isLoading ? "Yükleniyor..." : "Varlık ara veya seç..."}
                                searchPlaceholder="BTC, USD, EUR ara..."
                                disabled={isLoading}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="amount">Yatırım Tutarı (TRY)</Label>
                            <div className="relative">
                                <Wallet className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="amount"
                                    type="number"
                                    placeholder="Örn: 10000"
                                    className="pl-9"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="buyPrice">Alış Fiyatı (Birim Başına)</Label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="buyPrice"
                                    type="number"
                                    placeholder="Örn: 90000"
                                    className="pl-9"
                                    value={buyPrice}
                                    onChange={(e) => setBuyPrice(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="targetPrice">Hedef Satış Fiyatı</Label>
                            <div className="relative">
                                <TrendingUp className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="targetPrice"
                                    type="number"
                                    placeholder="Örn: 110000"
                                    className="pl-9"
                                    value={targetPrice}
                                    onChange={(e) => setTargetPrice(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fee">Komisyon (%) <span className="text-xs text-muted-foreground">(Alış + Satış)</span></Label>
                            <div className="relative">
                                <Percent className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="fee"
                                    type="number"
                                    placeholder="Örn: 0.1"
                                    step="0.01"
                                    className="pl-9"
                                    value={fee}
                                    onChange={(e) => setFee(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-4 md:space-y-6">
                    <Card className={cn(
                        "relative overflow-hidden border-2",
                        results.netProfitTRY >= 0 ? "border-green-500/50 bg-green-50/50 dark:bg-green-950/20" : "border-red-500/50 bg-red-50/50 dark:bg-red-950/20"
                    )}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Tahmini Net Kâr</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className={cn(
                                "text-3xl md:text-4xl font-bold",
                                results.netProfitTRY >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                            )}>
                                {results.netProfitTRY >= 0 ? "+" : ""}{results.netProfitTRY.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                <span className="text-lg md:text-xl ml-2 font-normal">TRY</span>
                            </div>
                            <p className="text-sm mt-1 font-medium">
                                ROI: {results.roi >= 0 ? "+" : ""}{results.roi.toFixed(2)}%
                            </p>
                        </CardContent>
                    </Card>

                    <div className="grid gap-4 grid-cols-2">
                        <Card>
                            <CardHeader className="pb-2 px-4 pt-4">
                                <CardTitle className="text-xs text-muted-foreground uppercase font-semibold">Toplam Birim</CardTitle>
                            </CardHeader>
                            <CardContent className="px-4 pb-4">
                                <div className="text-lg md:text-xl font-bold font-mono">{results.units.toFixed(6)}</div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="pb-2 px-4 pt-4">
                                <CardTitle className="text-xs text-muted-foreground uppercase font-semibold">Hedef Değer</CardTitle>
                            </CardHeader>
                            <CardContent className="px-4 pb-4">
                                <div className="text-lg md:text-xl font-bold font-mono">{results.targetValueTRY.toLocaleString('tr-TR')} <span className="text-sm font-normal text-muted-foreground">TRY</span></div>
                            </CardContent>
                        </Card>

                        <Card className="col-span-2">
                            <CardHeader className="pb-2 px-4 pt-4">
                                <CardTitle className="text-xs text-muted-foreground uppercase font-semibold flex items-center gap-2">
                                    <Scale className="h-3 w-3" /> Detaylar
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="px-4 pb-4 flex flex-col sm:flex-row sm:justify-between gap-2 text-sm">
                                <div>
                                    <span className="text-muted-foreground">Brüt Kâr:</span>
                                    <span className="ml-2 font-medium font-mono">{results.grossProfitTRY.toLocaleString('tr-TR')} TRY</span>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Tahm. Komisyon:</span>
                                    <span className="ml-2 font-medium text-red-500 font-mono">{(results.grossProfitTRY - results.netProfitTRY).toLocaleString('tr-TR')} TRY</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
