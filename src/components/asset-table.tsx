"use client";

import { useRouter } from "next/navigation";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Asset, Quote } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { ChevronRight, Star } from "lucide-react";

interface AssetTableProps {
    assets: (Asset & { price?: number; change24h?: number | null; timestamp?: string })[];
    isLoading: boolean;
    favorites?: string[];
    onToggleFavorite?: (assetId: string) => void;
}

export function AssetTable({ assets, isLoading, favorites = [], onToggleFavorite }: AssetTableProps) {
    const router = useRouter();

    if (isLoading) {
        return <TableSkeleton />;
    }

    return (
        <div className="rounded-md border overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-10"></TableHead>
                        <TableHead>Varlık</TableHead>
                        <TableHead className="hidden sm:table-cell">Sembol</TableHead>
                        <TableHead className="text-right">Fiyat</TableHead>
                        <TableHead className="text-right hidden sm:table-cell">24s Değişim</TableHead>
                        <TableHead className="hidden md:table-cell">Kaynak</TableHead>
                        <TableHead className="text-right hidden lg:table-cell">Güncelleme</TableHead>
                        <TableHead className="w-10"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {assets.map((asset) => {
                        const isFav = favorites.includes(asset.id);
                        return (
                            <TableRow
                                key={asset.id}
                                className="cursor-pointer transition-colors hover:bg-muted/50 group"
                                onClick={() => router.push(`/dashboard/${encodeURIComponent(asset.id)}`)}
                            >
                                {/* Favori yıldız */}
                                <TableCell className="pr-0">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onToggleFavorite?.(asset.id);
                                        }}
                                        className={cn(
                                            "p-1 rounded-md transition-all hover:scale-110",
                                            isFav
                                                ? "text-yellow-500 hover:text-yellow-400"
                                                : "text-muted-foreground/30 hover:text-muted-foreground/60"
                                        )}
                                    >
                                        <Star
                                            className={cn("h-4 w-4", isFav && "fill-current")}
                                        />
                                    </button>
                                </TableCell>
                                <TableCell className="font-medium">
                                    <div>{asset.name || asset.id}</div>
                                    {/* Mobilde sembol ve değişimi satır altında göster */}
                                    <div className="sm:hidden flex items-center gap-2 mt-0.5">
                                        <Badge variant="outline" className="text-[10px] px-1.5 py-0">{asset.symbol || asset.id}</Badge>
                                        {asset.change24h != null && (
                                            <span className={cn(
                                                "text-xs font-medium",
                                                asset.change24h > 0 ? "text-green-500" : asset.change24h < 0 ? "text-red-500" : ""
                                            )}>
                                                {asset.change24h > 0 ? "+" : ""}{asset.change24h.toFixed(2)}%
                                            </span>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    <Badge variant="outline">{asset.symbol || asset.id}</Badge>
                                </TableCell>
                                <TableCell className="text-right font-mono">
                                    {asset.price ? asset.price.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 4 }) : "⎯"}
                                    <span className="ml-1 text-xs text-muted-foreground">TRY</span>
                                </TableCell>
                                <TableCell className="text-right hidden sm:table-cell">
                                    {asset.change24h != null ? (
                                        <span className={cn(
                                            "font-medium",
                                            asset.change24h > 0 ? "text-green-500" : asset.change24h < 0 ? "text-red-500" : ""
                                        )}>
                                            {asset.change24h > 0 ? "+" : ""}{asset.change24h.toFixed(2)}%
                                        </span>
                                    ) : (
                                        <span className="text-muted-foreground text-xs italic">⎯</span>
                                    )}
                                </TableCell>
                                <TableCell className="capitalize text-xs text-muted-foreground hidden md:table-cell">{asset.source}</TableCell>
                                <TableCell className="text-right text-xs text-muted-foreground hidden lg:table-cell">
                                    {asset.timestamp ? new Date(asset.timestamp).toLocaleTimeString('tr-TR') : "⎯"}
                                </TableCell>
                                <TableCell>
                                    <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}

function TableSkeleton() {
    return (
        <div className="rounded-md border p-4 space-y-4">
            <div className="flex space-x-4">
                <Skeleton className="h-8 w-full" />
            </div>
            <Skeleton className="h-[400px] w-full" />
        </div>
    );
}
